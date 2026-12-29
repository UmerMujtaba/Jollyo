import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { palette, shadow, size } from '../../theme';
import { Icon } from './Icon';

// Round 56px icon-only button. Always pass accessibilityLabel.
// disabled: greyed out and not pressable. dimmed: looks disabled but still pressable (e.g. to show a hint).
export const IconButton = ({ icon, onPress, accessibilityLabel, tint, bg = palette.white, iconColor = palette.ink, style, disabled, dimmed }) => {
  const off = disabled || dimmed;
  return (

  <Pressable
    onPress={onPress}
    disabled={disabled}
    hitSlop={8}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    accessibilityState={{ disabled: !!off }}
    style={({ pressed }) => [styles.btn, { backgroundColor: tint || bg, opacity: pressed ? 0.85 : 1 }, !tint && styles.bordered, off && styles.off, style]}>
    <Icon name={icon} size={26} color={off ? OFF_ICON : iconColor} />
  </Pressable>
  );
};
const OFF_ICON = '#B4AEC8';
const styles = StyleSheet.create({
  btn: { width: size.touch, height: size.touch, borderRadius: size.touch / 2, alignItems: 'center', justifyContent: 'center' },
  bordered: { borderWidth: 1, borderColor: palette.lineSoft, ...shadow.soft },
  off: { backgroundColor: palette.sunken, borderColor: palette.sunken, shadowOpacity: 0, elevation: 0 },
});
export default IconButton;
