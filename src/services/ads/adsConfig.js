import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

/**
 * Kid-safe AdMob configuration.
 *
 * POLICY NOTES (read before shipping):
 * - Google Play Families: AdMob is a Families Self-Certified SDK. Every request must be tagged
 *   child-directed and limited to G-rated, non-personalized ads (done in initAds.js).
 * - Apple: apps in the Kids Category may not show third-party ads except in very limited cases.
 *   Ads are therefore OFF on iOS by default. Turn on only if the app is NOT in the Kids Category
 *   and you've checked App Store Review Guideline 1.3 / 5.1.4.
 * - Ads never appear in lessons, quizzes, voice practice, drawing or the music player,
 *   and never for Premium users.
 */
export const ADS_ENABLED = Platform.select({ android: true, ios: false, default: false });

// Replace with your real ad unit IDs from the AdMob console before release.
const PROD_BANNER = Platform.select({
  android: 'ca-app-pub-XXXXXXXXXXXXXXXX/ANDROID_BANNER_ID',
  ios: 'ca-app-pub-XXXXXXXXXXXXXXXX/IOS_BANNER_ID',
});
export const BANNER_UNIT_ID = __DEV__ ? TestIds.ADAPTIVE_BANNER : PROD_BANNER;

// Where banners may appear. Keep them away from big kid tap targets.
export const BANNER_PLACEMENTS = {
  home: true, // below the map, separated from the "Up next" card
  parentZone: true, // Settings (grown-up area)
  rewards: false,
};
