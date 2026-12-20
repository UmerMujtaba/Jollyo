import { createSlice } from '@reduxjs/toolkit';

// Cached entitlement so Premium works offline. The store (via RevenueCat) is the source of truth;
// this is refreshed on launch, after purchase/restore and whenever RevenueCat pushes an update.
const initialState = { isPremium: false, expiresAt: null, productId: null, lastCheckedAt: null };

const premiumSlice = createSlice({
  name: 'premium',
  initialState,
  reducers: {
    setEntitlement: (state, action) => {
      const { isPremium, expiresAt = null, productId = null } = action.payload;
      state.isPremium = !!isPremium;
      state.expiresAt = expiresAt;
      state.productId = productId;
      state.lastCheckedAt = Date.now();
    },
    resetPremium: () => initialState,
  },
});
export const { setEntitlement, resetPremium } = premiumSlice.actions;
export default premiumSlice.reducer;
