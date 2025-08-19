import { render, screen } from "@testing-library/react";
import Cart from "../Cart"
import Theme from "../../theme"
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../../redux/slices/cartSlice";
import { ThemeProvider } from "styled-components";


jest.mock('axios', () => ({
    get: jest.fn(() => Promise.resolve({ data: { data: [] } })),
  }));





const renderRedux = (Component, {preloadedState } = {}) => {

    const store = configureStore({
        reducer: { cart: cartReducer },
        preloadedState,
    })

    return render(<Provider store={store}>
        <ThemeProvider theme={Theme}>{Component} </ThemeProvider>
        </Provider>);
}





describe('cart componet', () => {
    
    
    
    it('shoul be render objets in cart', () => {
        const preloadedState = {
            cart: {
                items: [
                    {id:1, name:'Bioshok', price: 20.14, quantity:1},
                    {id:2, name: 'Battlefield', price: 55.90, quantity:1},
                ],
                totalQuantity:2,
                totalPrice: 76.04,
                cartOpen: true,
            }
        }

    renderRedux(<Cart/>,{preloadedState});


    expect(screen.getByText("Bioshok")).toBeInTheDocument();
    expect(screen.getByText("Battlefield")).toBeInTheDocument();
    expect(screen.getByText(/total de juegos: 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Precio total: \$76\.04/i)).toBeInTheDocument();
    })
})