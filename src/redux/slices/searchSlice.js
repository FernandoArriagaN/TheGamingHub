import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";



const ApKey = 'df4bc245693e494ab9df783b0bb07e10';
const BaseUrl = 'https://api.rawg.io/api/games?key=';



export const fetchGames = createAsyncThunk ("search/fetchGames" , async (payload, {rejectWithValue}) =>  {
    
    if(!payload.trim()) return rejectWithValue("Empty search")
    try {
        const response = await axios.get(`${BaseUrl}${ApKey}&search=${payload}`)
      return response.data.results;
    } catch (error) {
        return rejectWithValue(error.message);
    }
   
 });


const searchSlice = createSlice({
    name: 'search',
    initialState: {
        gamesList:[],
        gamesListStatus: "idle",
        error: null,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder

        .addCase(fetchGames.pending, (state) => {
            state.gamesListStatus = 'loading';
        })

        .addCase(fetchGames.fulfilled, (state, action) => {
            state.gamesListStatus = 'succeeded';
            state.gamesList = action.payload;
        })

        .addCase(fetchGames.rejected, (state, action) => {
            if(action.payload === "Empty search") {
                state.gamesListStatus = 'idle';
            } else { 
            state.gamesListStatus = 'failed';
            state.gamesList = action.error.message;
            state.gamesList = [];
            }
        })
    }
})


export default searchSlice.reducer;