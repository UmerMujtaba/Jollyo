import mobileAds, { MaxAdContentRating } from 'react-native-google-mobile-ads';
import crashlytics from '@react-native-firebase/crashlytics';
import { ADS_ENABLED } from './adsConfig';

let initPromise = null;

// Call once at startup. Safe to call repeatedly; failures never block the app.
export const initAds = () => {
  if (!ADS_ENABLED) return Promise.resolve(false);
  if (!initPromise) {
    initPromise = mobileAds()
      .setRequestConfiguration({
        maxAdContentRating: MaxAdContentRating.G, // general audiences only
        tagForChildDirectedTreatment: true, // COPPA: child-directed
        tagForUnderAgeOfConsent: true, // GDPR: under age of consent
        testDeviceIdentifiers: __DEV__ ? ['EMULATOR'] : [],
      })
      .then(() => mobileAds().initialize())
      .then(() => true)
      .catch(e => {
        try { crashlytics().recordError(e); } catch (_) {}
        initPromise = null; // allow a later retry
        return false;
      });
  }
  return initPromise;
};
