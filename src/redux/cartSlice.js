import { createSlice } from "@reduxjs/toolkit";

const cartReducer = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {   
    addToCart: (state, action) => {
      state.items.push(action.payload);
    },
    removeFromCart: (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      }
    },
}); 
export const { addToCart, removeFromCart } = cartReducer.actions;
export default cartReducer.reducer;