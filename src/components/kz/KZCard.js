import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { palette, radius, shadow } from '../../theme';

// White (or tinted) rounded surface with a hairline border and soft shadow.
export const KZCard = ({ children, style, tint, onPress, accessibilityLabel }) => {
  const s = [styles.card, tint && { backgroundColor: tint, borderColor: tint }, style];
  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [s, pressed && { transform: [{ scale: 0.98 }] }]}>
        {children}
      </Pressable>
    );
  }
  return <View style={s}>{children}</View>;
};
const styles = StyleSheet.create({
  card: { backgroundColor: palette.card, borderRadius: radius.lg, borderWidth: 1, borderColor: palette.lineSoft, ...shadow.soft },
});
export default KZCard;
