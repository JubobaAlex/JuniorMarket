import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ViewedState = {
  queue: number[];
  lastSent: Record<number, number>;
};

const initialState: ViewedState = {
  queue: [],
  lastSent: {},
};

const viewedSlice = createSlice({
    name:'viewed',
    initialState,
    reducers:{
        pushViewed(state , action:PayloadAction<number>) {
            const id = action.payload
            if(!state.queue.includes(id)) {
                state.queue.push(id)
            }
            state.lastSent[id] = Date.now();
        },
        clearQueue(state) {
            state.queue = []
        },
         restoreQueue(state, action: PayloadAction<number[]>) {
            for(let id of action.payload) {
                 if (!state.queue.includes(id)) state.queue.push(id);
            }
         }
    }
})
export const { pushViewed, clearQueue, restoreQueue } = viewedSlice.actions;
export const viewedReducer = viewedSlice.reducer;