import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ViewedProduct } from '../types/ViewedProduct';
import handleGetViewed from './handleGetViewed';

export type ViewedState = {
  queue: number[];
  lastSent: Record<number, number>;
  historyProduct: ViewedProduct[];
  error: { message: string } | null;
  loading: boolean;
};

const initialState: ViewedState = {
  queue: [],
  lastSent: {},
  historyProduct: [],
  error: null,
  loading: false,
};

export const fetchProductHistory = createAsyncThunk<
  ViewedProduct[],
  string | undefined,
  { rejectValue: { message: string } }
>(
  'viewed/fetchProductHistory',
  async (_, { rejectWithValue }) => {
    try {
      const data = await handleGetViewed();
      return data;
    } catch (err) {
      return rejectWithValue({
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }
);

const viewedSlice = createSlice({
  name: 'viewed',
  initialState,
  reducers: {
    pushViewed(state, action: PayloadAction<number>) {
      const id = action.payload;
      if (!state.queue.includes(id)) state.queue.push(id);
      state.lastSent[id] = Date.now();
    },
    clearQueue(state) {
      state.queue = [];
    },
    restoreQueue(state, action: PayloadAction<number[]>) {
      for (const id of action.payload) {
        if (!state.queue.includes(id)) state.queue.push(id);
      }
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductHistory.fulfilled, (state, action) => {
        state.historyProduct = action.payload;
        state.loading = false;
      })
      .addCase(fetchProductHistory.rejected, (state, action) => {
        state.error = action.payload ?? { message: 'Ошибка' };
        state.loading = false;
      });
  },
});

export const { pushViewed, clearQueue, restoreQueue, clearError } = viewedSlice.actions;
export const viewedReducer = viewedSlice.reducer;