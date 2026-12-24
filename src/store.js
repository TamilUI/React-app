import { configureStore } from "@reduxjs/toolkit";
import appleReducer from './appleSlice';

export const store = configureStore({
  reducer: {
    fridge: appleReducer, // ஆப்பிள் டப்பாவை ஃபிரிட்ஜில் வைக்கிறோம்
  },
});