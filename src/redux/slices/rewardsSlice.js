import { createSlice } from '@reduxjs/toolkit';
import { REWARD_KEYS, normalizeSticker } from '../../games/stickers';

const arr = v => (Array.isArray(v) ? v : []);
// Keeps one entry per sticker key, in the order they were earned; maps old-format stickers.
const mergeRewards = (type, ...lists) => {
  const out = [];
  lists.forEach(list => arr(list).forEach(s => {
    const n = normalizeSticker(type, s);
    if (n && !out.some(o => o.key === n.key)) out.push({ key: n.key, name: n.name });
  }));
  return out;
};

const initialState = REWARD_KEYS.reduce((o, k) => ({ ...o, [k]: [] }), {});

const rewardSlice = createSlice({
  name: 'rewards',
  initialState,
  reducers: {
    addSticker: (state, action) => {
      const { type, sticker } = action.payload || {};
      if (!REWARD_KEYS.includes(type)) return;
      state[type] = mergeRewards(type, state[type], [sticker]);
    },
    setFetchedRewards: (state, action) => {
      const data = action.payload || {};
      REWARD_KEYS.forEach(k => { state[k] = mergeRewards(k, state[k], data[k]); });
    },
    resetRewardsData: state => {
      REWARD_KEYS.forEach(k => { state[k] = []; });
    },
  },
});

export const { addSticker, setFetchedRewards, resetRewardsData } = rewardSlice.actions;
export default rewardSlice.reducer;
