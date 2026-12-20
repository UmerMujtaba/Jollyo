import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { palette, shadow, size } from '../../theme';
import { Icon } from './Icon';

// Round 56px icon-only button. Always pass accessibilityLabel.
export const IconButton = ({ icon, onPress, accessibilityLabel, tint, bg = palette.white, iconColor = palette.ink, style, disabled }) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    hitSlop={8}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    style={({ pressed }) => [styles.btn, { backgroundColor: tint || bg, opacity: pressed ? 0.85 : 1 }, !tint && styles.bordered, style]}>
    <Icon name={icon} size={26} color={iconColor} />
  </Pressable>
);
const styles = StyleSheet.create({
  btn: { width: size.touch, height: size.touch, borderRadius: size.touch / 2, alignItems: 'center', justifyContent: 'center' },
  bordered: { borderWidth: 1, borderColor: palette.lineSoft, ...shadow.soft },
});
export default IconButton;
