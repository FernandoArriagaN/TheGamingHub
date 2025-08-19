import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const ApKey = 'df4bc245693e494ab9df783b0bb07e10';
const BaseUrl = 'https://api.rawg.io/api';
const proxyUrl = 'https://cors-anywhere.herokuapp.com/';



export const normalizeName = (name) => {
    let simpleName = name.split(':')[0].trim().toLowerCase();
    return simpleName;
}


export const fetchGameDescription = createAsyncThunk("games/fetchGameDescription", async(id) => {
    const response = await axios.get(`${BaseUrl}/games/${id}`, {
        params: { key: ApKey },
    });
    return { id, data: response.data };  
})


export const fethPriceGames = createAsyncThunk("games/fetchPriceGames", 
    async (gameNames) => {

        const prices = {};
        
        await Promise.all(
        gameNames.map(async (name) => {
        try {
            const searchTitle = normalizeName(name);

          const { data: searchResults } = await axios.get(
            `${proxyUrl}https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(searchTitle)}`
          );

          if (searchResults.length > 0) {
            const gameID = searchResults[0].gameID;

            const { data: details } = await axios.get(
              `https://www.cheapshark.com/api/1.0/games?id=${gameID}`
            );

            prices[name] = details?.cheapestPriceEver?.price ?? null;
            console.log(`💵 Precio final para ${name}: ${prices[name]}`); 

          } else {
            
            prices[name] = null;
          }
        } catch (error) {
            

          prices[name] = null;
        }
      })
    );


    return prices;
  }
)


export const fetchTopGames = createAsyncThunk('games/fetchTop', async() => {
    const response = await axios.get(`${BaseUrl}/games`, {
        params: {
            key: ApKey,
            order: '-rating',
            page_size: 12,
        },
    });
    return response.data.results;
})


export const fetchNewGames = createAsyncThunk('games/fetchNew', async () => {
    const currentDate = new Date().toISOString().split('T')[0];
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    const lastMonthDate = lastMonth.toISOString().split('T')[0];

    const response = await axios.get(`${BaseUrl}/games`, {
        params: {
            key: ApKey,
            dates: `${lastMonthDate},${currentDate}`,
            order: '-released',
            page_size: 12,
        }
    });
    return response.data.results;
});



export const fetchTrailers = createAsyncThunk('games/fetchTrailer', async (gameId) => {
    const response = await axios.get(`${BaseUrl}/games/${gameId}/movies`, {
        params: {key: ApKey},
    }); 
    return {gameId, trailers: response.data.results};
});






const gamesSlice = createSlice({
    name: 'games',
    initialState: {
        topGames: [],
        newGames: [],
        priceGames: {},
        trailers:{},
        details: {},
        status: 'idle',
        topGamesStatus: 'idle',
        newGamesStatus: 'idle',
        priceGamesStatus: 'idle',
        error: null,
    },
    reducers:{},

    extraReducers: (builder) => {
        builder
        .addCase(fetchTopGames.pending, (state) => {
            state.topGamesStatus = 'loading';
        })


        .addCase(fetchTopGames.fulfilled, (state, action) => {
            state.topGamesStatus = 'succeeded';
            state.topGames = action.payload;
        })

        .addCase(fetchTopGames.rejected, (state, action) => {
            state.topGamesStatus = 'failed';
            state.error = action.error.message;
        })



        .addCase(fetchNewGames.pending, (state) => {
            state.newGamesStatus = 'loading';
        })
        .addCase(fetchNewGames.fulfilled, (state, action) => {
            state.newGamesStatus = 'succeeded';
            state.newGames = action.payload;
        })
        .addCase(fetchNewGames.rejected, (state, action) => {
            state.newGamesStatus = 'failed';
            state.error = action.error.message;
        })



        .addCase(fethPriceGames.pending, (state) => {
            state.status = 'loading';
        })

        .addCase(fethPriceGames.fulfilled, (state, action) => {
            state.status = 'succeeded';
            state.priceGames = action.payload;
        })

        .addCase(fethPriceGames.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message;
        })


        .addCase(fetchTrailers.pending, (state) => {
            state.status = 'loading';
        })

        .addCase(fetchTrailers.fulfilled, (state, action) => {
            const { gameId, trailers } = action.payload;
            state.trailers[gameId] = trailers;
            state.status = 'succeeded';
        })

        .addCase(fetchTrailers.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message;
        })

        .addCase(fetchGameDescription.fulfilled, (state, action) => {
            const {id, data} = action.payload;
            state.details[id] = data;
        } )
    },
});




export default gamesSlice.reducer;