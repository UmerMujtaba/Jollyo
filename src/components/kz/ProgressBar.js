import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { palette, radius } from '../../theme';

// Slim animated progress bar. value is 0..1.
export const ProgressBar = ({ value = 0, color = palette.sky, height = 10, style, accessibilityLabel }) => {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  const anim = useRef(new Animated.Value(clamped)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: clamped, duration: 350, useNativeDriver: false }).start();
  }, [clamped, anim]);
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, { height }, style]}>
      <Animated.View style={[styles.fill, { backgroundColor: color, width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
    </View>
  );
};
const styles = StyleSheet.create({
  track: { flex: 1, backgroundColor: palette.sunken, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
export default ProgressBar;
