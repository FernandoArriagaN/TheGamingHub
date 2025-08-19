import { createSlice } from "@reduxjs/toolkit";





const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items:[],
        cartOpen: false,
        totalQuantity: 0,
        totalPrice: 0,
    },

    reducers: {
        toggleCart: (state) => {
            state.cartOpen = !state.cartOpen;
        },

        openCart: (state) => {
            state.cartOpen = true;
        },

        closeCart: (state) => {
            state.cartOpen = false;
        },

        addToCart: (state, action) => {
            const newItem = action.payload;
            const priceNumber = Number(newItem.price) || 0;
            const existingItem = state.items.find(item => item.id === newItem.id);

            if (existingItem) {
                existingItem.quantity += 1;
                existingItem.totalPrice = Math.round((existingItem.totalPrice + priceNumber) * 100) / 100;
            } else {
                state.items.push({
                    id: newItem.id,
                    name: newItem.name,
                    image: newItem.image,
                    price: newItem.price || 0,
                    quantity: 1,
                    totalPrice: priceNumber || 0,
                });
            }

            state.totalQuantity += 1;
            state.totalPrice = Math.round((state.totalPrice + priceNumber) * 100) / 100;
        },
        
        removeFromCart: (state, action) => {
            const gameId = action.payload;
            const existingItem = state.items.find(item => item.id === gameId);
            
            if (existingItem) {
        

                state.totalQuantity -= existingItem.quantity;
                state.totalPrice = Math.round((state.totalPrice - existingItem.totalPrice) * 100) / 100;
                
                state.items = state.items.filter(item => item.id !== gameId);
            }
        },
        
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find(item => item.id === id);
            
            if (item && quantity > 0) {
                const difference = quantity - item.quantity;
                const itemPrice = Number(item.price);
               
                
                item.quantity = quantity;
                item.totalPrice = Math.round((itemPrice * item.quantity) * 100) / 100;
             
                state.totalQuantity += difference;
                state.totalPrice = Math.round((state.totalPrice + difference * itemPrice) * 100 ) /100;
                console.log("item.price:", item.price, typeof item.price);
                console.log("totalPrice:", state.totalPrice, typeof state.totalPrice);
                console.log("difference:", difference, typeof difference);

            }
        },
        
        clearCart: (state) => {
            state.items = [];
            state.totalQuantity = 0;
            state.totalPrice = 0;
            state.itemPrice= 0;
        },

        
    },

    
});





export const { 
    toggleCart, 
    openCart, 
    closeCart, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart 
} = cartSlice.actions;

export default cartSlice.reducer;