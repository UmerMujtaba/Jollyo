import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIsOnline } from '../../services/net/useIsOnline';
import { palette, radius } from '../../theme';
import { Icon } from './Icon';
import { Label } from './KZText';

// Small calm pill shown at the top while the device is offline.
export const OfflineBanner = () => {
  const online = useIsOnline();
  const insets = useSafeAreaInsets();
  if (online) return null;
  return (
    <View pointerEvents="none" style={[styles.wrap, { top: insets.top + 6 }]} accessibilityLiveRegion="polite">
      <View style={styles.pill}>
        <Icon name="wifiOff" size={18} color={palette.oopsStrong} />
        <Label style={{ color: palette.oopsStrong }}>You're offline. Saved games still work.</Label>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 100 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: palette.oopsSoft, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8 },
});
export default OfflineBanner;
