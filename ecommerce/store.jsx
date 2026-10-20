import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './src/cartSlice';

export const store = configureStore({
    reducer: {
        cart: cartReducer,
    },
});

// Save cart to localStorage whenever it changes
store.subscribe(() => {
    try {
        const cartItems = store.getState().cart.items;
        localStorage.setItem('cart', JSON.stringify(cartItems));
    } catch (error) {
        console.error('Error saving cart to localStorage:', error);
    }
});