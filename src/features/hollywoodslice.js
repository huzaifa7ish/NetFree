import { createSlice , createAsyncThunk } from '@reduxjs/toolkit'
import api from '../Axios/api';

export const fetchHollywood = createAsyncThunk(
    'movies/fetchHollywood',
    async () => {
        const response =await api.get ('/discover/movie', {
    params: {
      sort_by: 'release_date.desc',
      with_origin_country: 'US',
      page: 1
    }
  })
  return response.data.results;
    }
);

const hollywoodslice = createSlice({
  name: 'hollywood',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHollywood.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHollywood.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchHollywood.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});


export default hollywoodslice.reducer