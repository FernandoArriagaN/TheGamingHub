import { type } from "@testing-library/user-event/dist/type";
import { fetchTopGames, normalizeName } from "../../redux/slices/gamesSlice";
import reducer from "../../redux/slices/gamesSlice";


jest.mock('axios', () => ({
    get: jest.fn(() => Promise.resolve({ data: { data: [] } })),
  }));


describe('game slice', () => {


    it('should recharge top and news games', () => {

        const initialState = {
            topGames: [],
            topGames: [],
            topGamesStatus: 'idle',
            newGames: [],
            newGamesStatus: 'idle',
            priceGames: {},
            trailers: {},
            details: {},
            status: 'idle',
            error: null,
        };
        const mockData = [
            {id: 1, name: "Bioshok"},
            {id: 2, name: "Fifa 2000"},
        ]

        const action = {type: fetchTopGames.fulfilled.type, payload: mockData};
        const newState = reducer(initialState, action);

        expect(newState.topGamesStatus).toBe('succeeded');
        expect(newState.topGames).toEqual(mockData);
    })

    it('shoould normalice text', () => {

        expect(normalizeName("Halo: Infinite")).toBe("halo");
        expect(normalizeName("God of War")).toBe("god of war");
    })
})