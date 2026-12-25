import { configureStore } from "@reduxjs/toolkit";
import appleReducer from './appleSlice';
import logger from 'redux-logger';

export const store = configureStore({
  reducer: {
    fridge: appleReducer, // ஆப்பிள் டப்பாவை ஃபிரிட்ஜில் வைக்கிறோம்
  },

    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),

});