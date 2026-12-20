import { createSlice } from '@reduxjs/toolkit';

// Level + step for every game. Levels never end: each finished level makes the next one harder.
const blank = { level: 1, step: 0, best: 0 };
const gameProgressSlice = createSlice({
  name: 'gameProgress',
  initialState: {},
  reducers: {
    setStep: (state, action) => {
      const { id, step } = action.payload;
      state[id] = { ...(state[id] || blank), step };
    },
    levelUp: (state, action) => {
      const id = action.payload;
      const cur = state[id] || blank;
      state[id] = { level: cur.level + 1, step: 0, best: Math.max(cur.best || 0, cur.level) };
    },
    resetGameProgress: () => ({}),
  },
});
export const { setStep, levelUp, resetGameProgress } = gameProgressSlice.actions;
export const selectGame = id => s => s.gameProgressReducer?.[id] || blank;
export default gameProgressSlice.reducer;
