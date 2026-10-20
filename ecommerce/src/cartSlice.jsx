import { createSlice } from '@reduxjs/toolkit';

// Load cart items from localStorage
const loadCartFromLocalStorage = () => {
    try {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        return [];
    }
};

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: loadCartFromLocalStorage(),
        isOpen: false,
    },
    reducers: {
        toggleCart: (state) => {
            state.isOpen = !state.isOpen;
        },
        addItem: (state, action) => {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
               
                state.items.push({ ...action.payload, quantity: 1 });
            }
            state.isOpen = true;
        },
        removeItem: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        clearCart: (state) => {
            // Payment success ke baad poora cart khali karo
            state.items = [];
            localStorage.removeItem('cart'); // localStorage bhi clear karo
        },
    },
});
export const { toggleCart, addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
