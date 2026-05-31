import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FavorietenState, LiterairPunt } from '../../types';

const initialState: FavorietenState = {
  items: [],
};

const favorietenSlice = createSlice({
  name: 'favorieten',
  initialState,
  reducers: {
    toggleFavoriet: (state, action: PayloadAction<LiterairPunt>) => {
      const bestaat = state.items.some((p) => p.id === action.payload.id);
      if (bestaat) {
        state.items = state.items.filter((p) => p.id !== action.payload.id);
      } else {
        state.items.push(action.payload);
      }
    },
    resetFavorieten: (state) => {
      state.items = [];
    },
  },
});

const { reducer, actions } = favorietenSlice;
export default reducer;
export const { toggleFavoriet, resetFavorieten } = actions;
