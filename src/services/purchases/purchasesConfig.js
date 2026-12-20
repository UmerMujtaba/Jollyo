import { Platform } from 'react-native';

/**
 * Subscriptions via RevenueCat (wraps Google Play Billing + StoreKit, validates receipts server-side).
 * Setup: create products in Play Console / App Store Connect:
 *   kiddu_premium_1m, kiddu_premium_3m, kiddu_premium_6m (auto-renewing, one subscription group)
 * then in RevenueCat: entitlement "premium" + offering "default" with those 3 packages.
 */
export const REVENUECAT_API_KEY = Platform.select({
  android: 'goog_REPLACE_WITH_REVENUECAT_PUBLIC_KEY',
  ios: 'appl_REPLACE_WITH_REVENUECAT_PUBLIC_KEY',
});
export const ENTITLEMENT_ID = 'premium';
export const isPurchasesConfigured = () => !!REVENUECAT_API_KEY && !REVENUECAT_API_KEY.includes('REPLACE');
