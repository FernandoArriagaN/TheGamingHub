import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { ThemeProvider } from "styled-components"
import Theme from "../../theme"
import SearchInput from "../SearchInput"
import { Provider} from "react-redux";
import store from "../../redux/store"
import { MemoryRouter } from "react-router-dom";




jest.mock('axios', () => ({
    get: jest.fn(() => Promise.resolve({ data: { data: [] } })),
  }));






describe('Search input component', () => {
    it('should be render search componet', () => {
        render(
            <Provider store={store}>
            <ThemeProvider theme={Theme}>
                <MemoryRouter>
                <SearchInput/>
                </MemoryRouter>
            </ThemeProvider>
            </Provider>)
    })



    it('should be render title', () => {
        render(
            <Provider store={store}>
            <ThemeProvider theme={Theme}>
                <MemoryRouter>
                <SearchInput/>
                </MemoryRouter>
            </ThemeProvider>
            </Provider>)

            expect(screen.getByText("Busqueda de videojuegos")).toBeInTheDocument();

    })


    it('should be change input text', () => {

        render(
            <Provider store={store}>
            <ThemeProvider theme={Theme}>
                <MemoryRouter>
                <SearchInput/>
                </MemoryRouter>
            </ThemeProvider>
            </Provider>
        )
        fireEvent.change(screen.getByPlaceholderText("busqueda"), {target: {value: "halo"}});

        expect(screen.getByPlaceholderText("busqueda")).toHaveValue("halo");
    })


    it('should dispatch fetchGames on click buscar', async () => {

        render(
            <Provider store={store}>
            <ThemeProvider theme={Theme}>
                <MemoryRouter>
                <SearchInput/>
                </MemoryRouter>
            </ThemeProvider>
            </Provider>
        );
        fireEvent.change(screen.getByPlaceholderText("busqueda"), {target: {value: "halo"}});
        fireEvent.click(screen.getByText("Buscar"));
      
         await waitFor(() => {
        const state = store.getState();
        expect(state.search.gamesListStatus).toBe("loading");
    });
    });



    it('should no didpatch fetch games', async () => {
        render(
             <Provider store={store}>
        <ThemeProvider theme={Theme}>
            <MemoryRouter>
            <SearchInput/>
            </MemoryRouter>
        </ThemeProvider>
        </Provider>
        );


        fireEvent.click(screen.getByText("Buscar"));

        await waitFor(() => {
            const state = store.getState();
            expect(state.search.gamesListStatus).toBe("idle");
        });
    })
}) 