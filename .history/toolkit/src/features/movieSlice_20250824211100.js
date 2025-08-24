import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:4000/movies";

// Thunks
export const fetchMovies = createAsyncThunk("movies/fetchMovies", async (_, thunkAPI) => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const addMovie = createAsyncThunk("movies/addMovie", async (movie, thunkAPI) => {
  try {
    const res = await axios.post(API_URL, movie);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const updateMovie = createAsyncThunk("movies/updateMovie", async (movie, thunkAPI) => {
  try {
    const res = await axios.put(`${API_URL}/${movie.id}`, movie);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const deleteMovie = createAsyncThunk("movies/deleteMovie", async (id, thunkAPI) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    movies: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add
      .addCase(addMovie.fulfilled, (state, action) => {
        state.movies.push(action.payload);
      })
      .addCase(addMovie.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Update
      .addCase(updateMovie.fulfilled, (state, action) => {
        const idx = state.movies.findIndex((m) => m.id === action.payload.id);
        if (idx !== -1) state.movies[idx] = action.payload;
      })
      .addCase(updateMovie.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Delete
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.movies = state.movies.filter((m) => m.id !== action.payload);
      })
      .addCase(deleteMovie.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default moviesSlice.reducer;
