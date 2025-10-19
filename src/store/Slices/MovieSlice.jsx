import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Popular
export const popularMovies = createAsyncThunk(
  "movies/popularMovies",
  async (currentPage) => {
    try {
      const totalPage = 500;
      const res = await axios.get(
        `${import.meta.env.VITE_MOVIES_LISTS}page=${
          currentPage >= totalPage ? totalPage : currentPage
        }`
      );
      return res.data;
    } catch (error) {
      return new Error(error.response?.data || error.message);
    }
  }
);

// Now Playing
export const nowPlayingMovies = createAsyncThunk(
  "movies/nowPlayingMovies",
  async (currentPage) => {
    try {
      const totalPage = 296;
      const res = await axios.get(
        `${import.meta.env.VITE_NOW_PLAYING}page=${
          currentPage >= totalPage ? totalPage : currentPage
        }`
      );
      return res.data;
    } catch (error) {
      return new Error(error.response?.data || error.message);
    }
  }
);

// Movie Details
export const movieDetails = createAsyncThunk(
  "movies/movieDetails",
  async (movieId) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_MOVIE_Details}${movieId}`,
        {
          params: {
            api_key: import.meta.env.VITE_API_KEY,
            language: "en-US",
          },
        }
      );
      const data = await res.data;
      return data;
    } catch (error) {
      console.error(
        "Error fetching data:",
        error.response?.data || error.message
      );
      throw error;
    }
  }
);

// Video Play
export const videoPlay = createAsyncThunk(
  "movies/videoPlay",
  async (movieId) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_MOVIE_Details}${movieId}/videos`,
        {
          params: {
            api_key: import.meta.env.VITE_API_KEY,
            language: "en-US",
          },
        }
      );
      const data = await res.data;
      return data;
    } catch (error) {
      console.error(
        "Error fetching data:",
        error.response?.data || error.message
      );
      throw error;
    }
  }
);

// Cast
export const cast = createAsyncThunk("movies/cast", async (movieId) => {
  try {
    const res = await axios.get(
      `${import.meta.env.VITE_MOVIE_CAST}${movieId}/credits`,
      {
        params: {
          api_key: import.meta.env.VITE_API_KEY,
          language: "en-US",
        },
      }
    );
    const data = await res.data;
    return data;
  } catch (error) {
    console.error(
      "Error fetching data:",
      error.response?.data || error.message
    );
    throw error;
  }
});

export const moviesSlice = createSlice({
  initialState: {
    error: null,
    popular: [],
    nowPlaying: [],
    movieDetails: [],
    videoPlay: [],
    cast: [],
    loading: false,
  },
  name: "movies",
  reducers: {
    clearCast: (state) => {
      state.cast = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Popular Movies
      .addCase(popularMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(popularMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.popular = action.payload.results;
      })
      .addCase(popularMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })
      // Now Playing Movies
      .addCase(nowPlayingMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(nowPlayingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.nowPlaying = action.payload.results;
      })
      .addCase(nowPlayingMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })
      // Movie Details
      .addCase(movieDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(movieDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.movieDetails = action.payload;
        console.log(state.cast);
      })
      .addCase(movieDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })
      // Video Play
      .addCase(videoPlay.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(videoPlay.fulfilled, (state, action) => {
        state.loading = false;
        state.videoPlay = action.payload.results;
      })
      .addCase(videoPlay.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })
      // Cast
      .addCase(cast.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cast.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload.cast);
        state.cast = action.payload.cast;
      })
      .addCase(cast.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { clearCast } = moviesSlice.actions;
export default moviesSlice.reducer;
