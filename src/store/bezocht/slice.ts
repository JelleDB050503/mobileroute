import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BezochtState } from '../../types';

const initialState: BezochtState = {
  puntIds: [],
};

const bezochtSlice = createSlice({
  name: 'bezocht',
  initialState,
  reducers: {
    markeerBezocht: (state, action: PayloadAction<string>) => {
      if (!state.puntIds.includes(action.payload)) {
        state.puntIds.push(action.payload);
      }
    },
    verwijderBezocht: (state, action: PayloadAction<string>) => {
      state.puntIds = state.puntIds.filter((id) => id !== action.payload);
    },
    resetBezocht: (state) => {
      state.puntIds = [];
    },
  },
});

const { reducer, actions } = bezochtSlice;
export default reducer;
export const { markeerBezocht, verwijderBezocht, resetBezocht } = actions;
