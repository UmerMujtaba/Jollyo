/**
 * Premium subscriptions through Google Play Billing (react-native-iap). No third-party service.
 *
 * Play Console setup (Monetize > Products > Subscriptions), one subscription per plan:
 *   kiddu_premium_1m  base plan: monthly auto-renewing
 *   kiddu_premium_3m  base plan: every 3 months
 *   kiddu_premium_6m  base plan: every 6 months
 * Set a price per country there (e.g. PKR for Pakistan); the app shows the store's local price.
 * Purchases only work in a build installed from Play (internal testing track is fine) with a
 * licence-tester Google account.
 */
export const PLAN_ORDER = ['MONTHLY', 'THREE_MONTH', 'SIX_MONTH'];

// Fallback prices, shown only until Google Play returns the real local price (or when offline).
export const PLAN_PRICES = {
  MONTHLY: { productId: 'kiddu_premium_1m', months: 1, price: 4.99, priceString: '$4.99' },
  THREE_MONTH: { productId: 'kiddu_premium_3m', months: 3, price: 11.99, priceString: '$11.99' },
  SIX_MONTH: { productId: 'kiddu_premium_6m', months: 6, price: 19.99, priceString: '$19.99' },
};
export const PREMIUM_SKUS = PLAN_ORDER.map(t => PLAN_PRICES[t].productId);
export const planForSku = sku => PLAN_ORDER.find(t => PLAN_PRICES[t].productId === sku) || null;
