import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Theme from "../../theme";
import Header from "../Header";
import { MemoryRouter } from "react-router-dom";
import '@testing-library/jest-dom';


const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      menu: (state = { menuOpen: false }, action) => state,
      cart: (state = { items: [] }, action) => state,
     
    },
    preloadedState: initialState
  });
};

describe("Header component", () => {
  it("should show icons and logo", () => {
    const mockStore = createMockStore({
      menu: { menuOpen: false },
      cart: { items: [] }
    });

    render(
      <Provider store={mockStore}>
        <MemoryRouter initialEntries={['/']}>
          <ThemeProvider theme={Theme}>
            <Header />
          </ThemeProvider>
        </MemoryRouter>
      </Provider>
    );

    const CartIcon = screen.getByAltText("iconCart");
    expect(CartIcon).toBeInTheDocument(); 

    const MenuIcon = screen.getByAltText("menuIcon");
    expect(MenuIcon).toBeInTheDocument();


    const TitleLogo = screen.getByAltText("thegaminghub");
    expect(TitleLogo).toBeInTheDocument();
  });
});