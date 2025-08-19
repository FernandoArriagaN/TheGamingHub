import { configureStore } from "@reduxjs/toolkit";
import menuReducer from './slices/menuSlice';
import gamesReducer from './slices/gamesSlice'
import cartReducer from './slices/cartSlice'
import searchReducer from './slices/searchSlice'

const store = configureStore ({
    reducer: {
        menu: menuReducer,
        games: gamesReducer,
        cart: cartReducer,
        search: searchReducer,
    }
})




export default store;