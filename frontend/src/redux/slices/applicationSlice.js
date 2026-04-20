import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../utils/api';

export const applyToJob = createAsyncThunk('applications/apply', async ({ jobId, formData }, { rejectWithValue }) => {
  try {
    const { data } = await API.post(`/applications/${jobId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to apply');
  }
});

export const fetchMyApplications = createAsyncThunk('applications/fetchMine', async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get('/applications/me');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed');
  }
});

export const fetchJobApplicants = createAsyncThunk('applications/fetchApplicants', async (jobId, { rejectWithValue }) => {
  try {
    const { data } = await API.get(`/applications/job/${jobId}`);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed');
  }
});

export const updateApplicationStatus = createAsyncThunk('applications/updateStatus', async ({ id, status, notes }, { rejectWithValue }) => {
  try {
    const { data } = await API.put(`/applications/${id}/status`, { status, notes });
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed');
  }
});

const applicationSlice = createSlice({
  name: 'applications',
  initialState: {
    myApplications: [],
    jobApplicants: [],
    currentJobInfo: null,
    loading: false,
    error: null
  },
  reducers: {
    clearError: (state) => { state.error = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(applyToJob.pending, (state) => { state.loading = true; })
      .addCase(applyToJob.fulfilled, (state) => { state.loading = false; })
      .addCase(applyToJob.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyApplications.pending, (state) => { state.loading = true; })
      .addCase(fetchMyApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.myApplications = action.payload.applications;
      })
      .addCase(fetchMyApplications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchJobApplicants.pending, (state) => { state.loading = true; })
      .addCase(fetchJobApplicants.fulfilled, (state, action) => {
        state.loading = false;
        state.jobApplicants = action.payload.applications;
        state.currentJobInfo = action.payload.job;
      })
      .addCase(fetchJobApplicants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        const updated = action.payload.application;
        const idx = state.jobApplicants.findIndex(a => a._id === updated._id);
        if (idx !== -1) {
          state.jobApplicants[idx] = { ...state.jobApplicants[idx], status: updated.status, notes: updated.notes };
        }
      });
  }
});

export const { clearError } = applicationSlice.actions;
export default applicationSlice.reducer;
