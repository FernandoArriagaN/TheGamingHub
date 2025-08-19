import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { ThemeProvider } from "styled-components"
import Theme from "../../theme";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import GameInfo from "../GameInfo";


const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      games: (state = {
        topGames: [],
        newGames: [],
        specialOffersGames: [],
        details: {},
        trailers: {}
      }, action) => state,
      search: (state = { gameList: [] }, action) => state,
    },
    preloadedState: initialState
  });
};

jest.mock('axios', () => ({
    get: jest.fn(() => Promise.resolve({ data: { data: [] } })),
  }));



describe('game info component', () => {

    const mockGame = {
    id: 1,
    name: "Test Game",
    background_image: "https://example.com/image.jpg",
    rating: 4.5,
    released: "2023-01-15",
    platforms: [
      { platform: { name: "PC" } },
      { platform: { name: "PlayStation 5" } }
    ]
  };

    it('should be render componet', () => {
      const mockStore = createMockStore({
      games: {
        topGames: [mockGame], 
        newGames: [],
        specialOffersGames: [],
        details: {},
        trailers: {}
      },
      search: { gameList: [] }
    });

    render(
      <Provider store={mockStore}>
        <MemoryRouter initialEntries={[{
            pathname: '/game/1',
            state: { game: mockGame }}]}>
        <ThemeProvider theme={Theme}>
          <GameInfo />
          </ThemeProvider>
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByTestId("GameInfoDetails")).toBeInTheDocument();
  });
   


})