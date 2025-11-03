import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const login = createAsyncThunk('auth/login', async (payload) => {
  const res = await api.post('/auth/login', payload);
  return res.data;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { token: null, user: null, status: 'idle' },
  reducers: {
    logout: (state) => { state.token = null; state.user = null; }
  },
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;