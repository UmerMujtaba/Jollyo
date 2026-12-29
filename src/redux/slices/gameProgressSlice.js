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
    // Merge progress saved in the cloud: keep whichever is further along for each game.
    mergeGameProgress: (state, action) => {
      const incoming = action.payload || {};
      Object.keys(incoming).forEach(id => {
        const a = state[id] || blank;
        const b = incoming[id] || blank;
        const further = (b.level || 1) > (a.level || 1) || ((b.level || 1) === (a.level || 1) && (b.step || 0) > (a.step || 0));
        state[id] = further ? { level: b.level || 1, step: b.step || 0, best: Math.max(a.best || 0, b.best || 0) } : a;
      });
    },
  },
});
export const { setStep, levelUp, resetGameProgress, mergeGameProgress } = gameProgressSlice.actions;
export const selectGame = id => s => s.gameProgressReducer?.[id] || blank;
export default gameProgressSlice.reducer;
