import { createSlice , createAsyncThunk } from '@reduxjs/toolkit'
import api from '../Axios/api';

export const fetchLollywood = createAsyncThunk(
    'movies/fetchLollywood',
    async () => {
        const response =await api.get ('/discover/movie', {
    params: {
      sort_by: 'release_date.desc',
      with_origin_country: 'PK',
      with_original_language: 'ur', // optional: helps filter for Urdu-language fil
      page: 1
    }
  })
  return response.data.results;
    }
);

const lollywoodslice = createSlice({
  name: 'lollywood',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLollywood.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLollywood.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchLollywood.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});


export default lollywoodslice.reducer