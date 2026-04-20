import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../utils/api';

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async (params, { rejectWithValue }) => {
  try {
    const { data } = await API.get('/jobs', { params });
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch jobs');
  }
});

export const fetchJob = createAsyncThunk('jobs/fetchJob', async (id, { rejectWithValue }) => {
  try {
    const { data } = await API.get(`/jobs/${id}`);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch job');
  }
});

export const createJob = createAsyncThunk('jobs/createJob', async (jobData, { rejectWithValue }) => {
  try {
    const { data } = await API.post('/jobs', jobData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create job');
  }
});

export const updateJob = createAsyncThunk('jobs/updateJob', async ({ id, jobData }, { rejectWithValue }) => {
  try {
    const { data } = await API.put(`/jobs/${id}`, jobData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update job');
  }
});

export const deleteJob = createAsyncThunk('jobs/deleteJob', async (id, { rejectWithValue }) => {
  try {
    await API.delete(`/jobs/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete job');
  }
});

export const fetchMyJobs = createAsyncThunk('jobs/fetchMyJobs', async (_, { rejectWithValue, signal }) => {
  try {
    const { data } = await API.get('/jobs/me/employer', { signal });
    return data;
  } catch (err) {
    if (err.name === 'CanceledError' || err.name === 'AbortError') return { jobs: [] };
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch your jobs');
  }
});

const jobSlice = createSlice({
  name: 'jobs',
  initialState: {
    jobs: [],
    currentJob: null,
    myJobs: [],
    pagination: null,
    loading: false,
    error: null
  },
  reducers: {
    clearCurrentJob: (state) => { state.currentJob = null; },
    clearError: (state) => { state.error = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => { state.loading = true; })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.jobs = action.payload.jobs;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchJob.pending, (state) => { state.loading = true; })
      .addCase(fetchJob.fulfilled, (state, action) => {
        state.loading = false;
        state.currentJob = action.payload.job;
      })
      .addCase(fetchJob.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createJob.fulfilled, (state, action) => {
        state.myJobs.unshift(action.payload.job);
      })
      .addCase(updateJob.fulfilled, (state, action) => {
        const idx = state.myJobs.findIndex(j => j._id === action.payload.job._id);
        if (idx !== -1) state.myJobs[idx] = action.payload.job;
      })
      .addCase(deleteJob.fulfilled, (state, action) => {
        state.myJobs = state.myJobs.filter(j => j._id !== action.payload);
      })
      .addCase(fetchMyJobs.pending, (state) => { state.loading = true; })
      .addCase(fetchMyJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.myJobs = action.payload.jobs || [];
      })
      .addCase(fetchMyJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.myJobs = [];
      });
  }
});

export const { clearCurrentJob, clearError } = jobSlice.actions;
export default jobSlice.reducer;
