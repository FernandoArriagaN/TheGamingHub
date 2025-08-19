import {act, fireEvent, render, screen } from "@testing-library/react"
import SpecialOffers  from "../SpecialOffers"
import { Provider } from "react-redux"
import { ThemeProvider } from "styled-components"
import { MemoryRouter } from "react-router-dom"
import Theme from "../../theme"
import { configureStore } from "@reduxjs/toolkit"
import gamesReducer from "../../redux/slices/gamesSlice";
import cartReducer from "../../redux/slices/cartSlice";
import { useDispatch } from "react-redux";

const mockDispatch = jest.fn(); // afuera, a nivel de test

jest.mock("react-redux", () => {
  const actual = jest.requireActual("react-redux");
  return {
    ...actual,
    useDispatch: () => mockDispatch, // devolvemos el mock de afuera
  };
});



jest.mock('axios', () => ({
  get: jest.fn((url) => {
    if (url.includes('cheapshark.com')) {
    
      return Promise.resolve({ data: [] });
    } else if (url.includes('/games/')) {
    


      return Promise.resolve({ data: { id: 1, name: 'Game 1', description: 'Desc' } });
    } else {




      return Promise.resolve({
        data: {
          results: [
            { id: 1, name: "Game 1" },
            { id: 2, name: "Game 2" },
          ],
        },
      });
    }
  }),
}));




const mockStore = configureStore({
    reducer: {
        games: gamesReducer,
        cart: cartReducer,
    },
    preloadedState: {
        games: {
            newGames: [{id:1, name: "Metal Gear"}],
            topGames: [],
            status: "succeeded",
            newGamesStatus:"succeeded",
            topGamesStatus: "succeeded",
            priceGames: {},
            priceGamesStatus: "succeeded",
            trailers: {},
            details: {},
            error: null,
        },

        cart: {
            items: [],
            total: 0,
            cartOpen: false,
            totalQuantity: 0,
            totalPrice: 0,
        }
    }
})



describe('special offers component', () => {

    it('should render component', async () => {
        await act(async () => {

        render(
          <Provider store={mockStore}>
            <ThemeProvider theme={Theme}>
              <MemoryRouter>
                <SpecialOffers />
              </MemoryRouter>
            </ThemeProvider>
          </Provider>
        )
        })
       
    })


    it('should show title ',  async() => {

        await act (async () => {

            render(
            <Provider store={mockStore}>
              <ThemeProvider theme={Theme}>
                <MemoryRouter>
                  <SpecialOffers/>
                </MemoryRouter>
              </ThemeProvider>
            </Provider>
        )
        })
       
        expect(await screen.findByText("New Releases")).toBeInTheDocument();
    })


    it('should add to cart on click', async() => {

       await act (async () => {

            render(
            <Provider store={mockStore}>
              <ThemeProvider theme={Theme}>
                <MemoryRouter>
                  <SpecialOffers/>
                </MemoryRouter>
              </ThemeProvider>
            </Provider>
        )
        })
      const AddGame = screen.getAllByRole("button", {name: /A d d G a m e/}) 
       fireEvent.click(AddGame[0]);

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "cart/addToCart",
          payload: expect.any(Object),
        }))
    })
})