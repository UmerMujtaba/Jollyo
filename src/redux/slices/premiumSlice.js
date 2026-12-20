import { createSlice } from '@reduxjs/toolkit';

// Cached entitlement so Premium works offline. Google Play is the source of truth;
// this is refreshed on launch and after purchase/restore (services/purchases/PurchasesProvider.js).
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
