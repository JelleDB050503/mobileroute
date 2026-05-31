import { createSlice } from '@reduxjs/toolkit';

interface ThemaState {
isDonker: boolean;
}

const initialState: ThemaState = {
isDonker: false,
};

const themaSlice = createSlice({
name: 'thema',
initialState,
reducers: {
// Wissel tussen donker en licht thema
toggleThema: (state) => {
      state.isDonker = !state.isDonker;
    },
  },
});

export const { toggleThema } = themaSlice.actions;
export default themaSlice.reducer;