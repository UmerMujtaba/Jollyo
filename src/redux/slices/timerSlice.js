import { createSlice } from '@reduxjs/toolkit';

const today = () => new Date().toISOString().slice(0, 10);

// Daily screen time. Persisted (redux-persist), resets every calendar day.
const initialState = {
  elapsedTime: 0, // legacy field, kept for older screens
  day: today(),
  usedSec: 0,
  dailyLimitMin: 30,
  extraMin: 0,
  playedDates: [],
};

const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    tick: (state, action) => {
      const d = today();
      if (state.day !== d) {
        state.day = d;
        state.usedSec = 0;
        state.extraMin = 0;
      }
      state.usedSec = (state.usedSec || 0) + (action.payload || 1);
      const dates = state.playedDates || [];
      if (!dates.includes(d)) state.playedDates = [...dates, d].slice(-14);
      state.elapsedTime = state.usedSec;
    },
    setDailyLimit: (state, action) => {
      state.dailyLimitMin = action.payload;
    },
    addExtraMinutes: (state, action) => {
      state.extraMin = (state.extraMin || 0) + action.payload;
    },
    setElapsedTime: (state, action) => {
      state.elapsedTime = action.payload;
    },
    resetElapsedTime: state => {
      state.elapsedTime = 0;
      state.usedSec = 0;
    },
  },
});

export const { tick, setDailyLimit, addExtraMinutes, setElapsedTime, resetElapsedTime } = timerSlice.actions;
export const selectScreenTime = s => {
  const t = s.timerReducer || initialState;
  const fresh = t.day === today();
  const used = fresh ? t.usedSec || 0 : 0;
  const limitSec = ((t.dailyLimitMin || 30) + (fresh ? t.extraMin || 0 : 0)) * 60;
  return { usedSec: used, limitMin: t.dailyLimitMin || 30, limitSec, timesUp: used >= limitSec };
};
// Weekday indexes (0 = Monday) of this week's days with any play time.
export const selectPlayedThisWeek = s => {
  const dates = s.timerReducer?.playedDates || [];
  const now = new Date();
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  return dates
    .map(d => new Date(d + 'T00:00:00'))
    .filter(d => d >= monday)
    .map(d => (d.getDay() + 6) % 7);
};
export default timerSlice.reducer;
