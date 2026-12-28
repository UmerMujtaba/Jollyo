import React, { useRef } from 'react';
import { ActivityIndicator, Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import HapticFeedback from 'react-native-haptic-feedback';
import { fontFamily, palette, radius, shadow, size } from '../../theme';
import { Icon } from './Icon';

const VARIANTS = {
  primary: { bg: palette.skyStrong, fg: palette.white },
  sun: { bg: palette.sun, fg: palette.ink },
  mint: { bg: palette.mint, fg: palette.ink },
  oops: { bg: palette.oops, fg: palette.ink },
  purple: { bg: palette.purple, fg: palette.ink },
  ghost: { bg: palette.white, fg: palette.ink, border: palette.line },
};

/**
 * Pill button: one primary per screen.
 * Handles loading (spinner + blocks double taps), disabled, icon, haptics, press scale.
 */
export const KZButton = ({
  title, onPress, variant = 'primary', icon, loading = false, disabled = false,
  small = false, style, accessibilityLabel, testID,
}) => {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const scale = useRef(new Animated.Value(1)).current;
  const busy = loading || disabled;
  const animate = to => Animated.spring(scale, { toValue: to, useNativeDriver: true, speed: 40, bounciness: 6 }).start();

  const handlePress = () => {
    if (busy || !onPress) return;
    HapticFeedback.trigger('impactLight', { enableVibrateFallback: false });
    onPress();
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }, small ? null : styles.block, style]}>
      <Pressable
        onPress={handlePress}
        onPressIn={() => animate(0.97)}
        onPressOut={() => animate(1)}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || title}
        accessibilityState={{ disabled: busy, busy: loading }}
        testID={testID}
        style={[
          styles.base,
          small && styles.small,
          { backgroundColor: disabled ? palette.sunken : v.bg },
          v.border && { borderWidth: 1.5, borderColor: v.border },
          !disabled && variant === 'primary' && shadow.button,
        ]}>
        {loading ? (
          <ActivityIndicator color={v.fg} />
        ) : (
          <View style={styles.row}>
            {icon ? <Icon name={icon} size={22} color={disabled ? palette.inkMuted : v.fg} strokeWidth={3} /> : null}
            <Text maxFontSizeMultiplier={1.3} style={[styles.text, { color: disabled ? palette.inkMuted : v.fg }]}>{title}</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  block: { alignSelf: 'stretch' },
  base: {
    height: size.button,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  small: { height: 52, paddingHorizontal: 22 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { fontFamily: fontFamily.bodyHeavy, fontSize: 20 },
});
export default KZButton;
