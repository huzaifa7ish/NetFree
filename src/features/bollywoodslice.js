import { createSlice , createAsyncThunk } from '@reduxjs/toolkit'
import api from '../Axios/api';

export const fetchBollywood = createAsyncThunk(
    'movies/fetchBollywood',
    async () => {
        const response =await api.get ('/discover/movie', {
    params: {
      sort_by: 'release_date.desc',
      with_origin_country: 'IN',
      with_original_language: 'hi', // optional but helps narrow to Hindi
      page: 1
    }
  })
  return response.data.results;
    }
);

const bollywoodslice = createSlice({
  name: 'bollywood',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBollywood.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBollywood.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBollywood.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});


export default bollywoodslice.reducer