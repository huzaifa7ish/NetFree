import { configureStore } from '@reduxjs/toolkit';
import moviesReducer from './features/movieslice';
import hollywoodReducer from './features/hollywoodslice';
import bodyReducer from './features/bodyslice'
import bollywoodReducer from './features/bollywoodslice';
import lollywoodReducer from './features/lollywoodslice';

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    hollywood: hollywoodReducer,
    body: bodyReducer,
    bollywood: bollywoodReducer,
    lollywood: lollywoodReducer,
  },
});
