import React, { useEffect, useState } from 'react';
import crashlytics from '@react-native-firebase/crashlytics';
import { StyleSheet, View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { useSelector } from 'react-redux';
import { Label } from '../../components/kz/KZText';
import { palette, radius } from '../../theme';
import { useIsOnline } from '../net/useIsOnline';
import { ADS_ENABLED, BANNER_PLACEMENTS, BANNER_UNIT_ID } from './adsConfig';

/**
 * Banner that is safe for a kids app:
 * - hidden for Premium users, when offline, when ads are disabled for the platform or placement
 * - child-directed, G-rated, non-personalized requests only
 * - clearly labelled "Ad" and padded away from kid controls
 * - collapses silently if no ad loads (no empty box, no crash)
 */
export const KidSafeBanner = ({ placement, style }) => {
  const isPremium = useSelector(s => s.premiumReducer?.isPremium);
  const online = useIsOnline();
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [attempt, setAttempt] = useState(0);
  // No ad yet (common for new apps and kid-safe requests): try again later instead of giving up.
  useEffect(() => {
    if (!failed || attempt >= 5) return undefined;
    const t = setTimeout(() => { setFailed(false); setAttempt(a => a + 1); }, 30000 * (attempt + 1));
    return () => clearTimeout(t);
  }, [failed, attempt]);

  if (!ADS_ENABLED || !BANNER_PLACEMENTS[placement] || isPremium || !online || failed) return null;

  return (
    <View style={[styles.wrap, !loaded && styles.hidden, style]} accessibilityLabel="Advertisement">
      {loaded ? <Label style={styles.tag}>Ad</Label> : null}
      <BannerAd
        unitId={BANNER_UNIT_ID}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        key={attempt}
        onAdLoaded={() => setLoaded(true)}
        onAdFailedToLoad={e => {
          // Shows in Firebase Crashlytics (non-fatals) with AdMob's reason, e.g. no-fill or invalid-request.
          try { crashlytics().log(`banner ${placement} failed: ${e?.code || ''} ${e?.message || ''}`); crashlytics().recordError(new Error(`AdMob banner: ${e?.code || 'unknown'} ${e?.message || ''}`)); } catch (_) {}
          setFailed(true);
        }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  wrap: { marginVertical: 16, paddingVertical: 8, borderRadius: radius.md, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.lineSoft, alignItems: 'center', overflow: 'hidden' },
  hidden: { height: 0, marginVertical: 0, paddingVertical: 0, borderWidth: 0, opacity: 0 },
  tag: { alignSelf: 'flex-start', marginLeft: 12, marginBottom: 4, fontSize: 11, color: palette.inkMuted },
});
export default KidSafeBanner;
