import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAllJobs } from "../api/jobsApi";

// Async thunk to fetch jobs from the API with search & filter params
export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { searchQuery, filters } = getState().jobs;

      // Build query params from current search/filter state
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (filters.type) params.type = filters.type;
      if (filters.location) params.location = filters.location;

      const jobs = await fetchAllJobs(params);
      return jobs;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch jobs");
    }
  }
);

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    searchQuery: "",
    filters: {
      type: "",      // "full-time", "part-time", "internship", or "" for all
      location: "",  // location search string
    },
    loading: false,
    error: null,
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilters: (state, action) => {
      // Merge new filter values with existing ones
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.searchQuery = "";
      state.filters = { type: "", location: "" };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.jobs = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSearchQuery, setFilters, clearFilters } = jobsSlice.actions;
export default jobsSlice.reducer;
