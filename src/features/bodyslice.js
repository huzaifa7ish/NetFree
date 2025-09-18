import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../Axios/api';

// Fetch popular movies for Body.js
export const fetchPopularMovies = createAsyncThunk(
  'body/fetchPopularMovies',
  async () => {
    const response = await api.get('/movie/popular');
    return response.data.results;
  }
);

// Fetch top movies for Body.js
export const fetchTopMovies = createAsyncThunk(
  'body/fetchTopMovies',
  async () => {
    const response = await api.get('/discover/movie', {
      params: {
        sort_by: 'vote_average.desc',
        'vote_count.gte': 100,
        'primary_release_date.gte': '2023-01-01',
      },
    });
    return response.data.results;
  }
);

// Fetch genres for Body.js
export const fetchGenres = createAsyncThunk(
  'body/fetchGenres',
  async () => {
    const response = await api.get('/genre/movie/list');
    return response.data.genres;
  }
);

const bodySlice = createSlice({
  name: 'body',
  initialState: {
    movies: [],
    topMovies: [],
    genres: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Popular movies
      .addCase(fetchPopularMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })
      .addCase(fetchPopularMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Top movies
      .addCase(fetchTopMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTopMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.topMovies = action.payload;
      })
      .addCase(fetchTopMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Genres
      .addCase(fetchGenres.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.loading = false;
        state.genres = action.payload;
      })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default bodySlice.reducer;
