import { act, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import store from "../../redux/store"
import Theme from "../../theme";
import App from "../../App";




jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve({ data: { results: [] } })),
}));


beforeEach(() => {
  jest.useFakeTimers();
})

afterEach(() => {
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
})
        





describe('app  component', () => {

    it('should render app', () => {

        render(
        <Provider store={store} >
          <ThemeProvider theme={Theme}>
            <MemoryRouter initialEntries={['/']}>
              <App />
            </MemoryRouter>
          </ThemeProvider>
        </Provider>
       )


    })



    it('should be render mesaase add to cart', () => {


      render(
        <Provider store={store} >
          <ThemeProvider theme={Theme}>
            <MemoryRouter initialEntries={['/']}>
              <App />
            </MemoryRouter>
          </ThemeProvider>
        </Provider>
      )

   act(() => {
    
      store.dispatch({ type: 'cart/addToCart', payload: { id: 1, name: "gameofthrones", price: 25.00 } });
    });

    expect(screen.getByText("Se agregó al carrito")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(2500);
    });

   
    });

      
  
})