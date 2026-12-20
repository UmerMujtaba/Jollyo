import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import HapticFeedback from 'react-native-haptic-feedback';
import { fontFamily, palette, radius, shadow } from '../../theme';
import { Icon } from './Icon';

/**
 * Big answer choice for every quiz.
 * state: 'idle' | 'selected' | 'correct' | 'wrong'
 * Wrong = gentle orange + two-pass shake (skipped when Reduce Motion is on). Never red.
 */
export const AnswerTile = ({ label, children, state = 'idle', onPress, height = 96, disabled, accessibilityLabel }) => {
  const shake = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let cancelled = false;
    if (state === 'wrong') {
      HapticFeedback.trigger('notificationWarning', { enableVibrateFallback: false });
      AccessibilityInfo.isReduceMotionEnabled().then(reduce => {
        if (reduce || cancelled) return;
        Animated.sequence(
          [-6, 6, -4, 4, -2, 0].map(x => Animated.timing(shake, { toValue: x, duration: 60, useNativeDriver: true })),
        ).start();
      });
    }
    if (state === 'correct') HapticFeedback.trigger('notificationSuccess', { enableVibrateFallback: false });
    return () => { cancelled = true; };
  }, [state, shake]);

  const look = {
    idle: { bg: palette.card, border: palette.line, fg: palette.ink, ring: null },
    selected: { bg: palette.skySoft, border: palette.sky, fg: palette.ink, ring: 'rgba(77,166,255,0.16)' },
    correct: { bg: palette.mintSoft, border: palette.mint, fg: palette.mintStrong, ring: 'rgba(94,211,165,0.2)' },
    wrong: { bg: palette.oopsSoft, border: palette.oops, fg: palette.oopsStrong, ring: 'rgba(255,164,92,0.2)' },
  }[state];

  const stateText = state === 'correct' ? ', correct' : state === 'wrong' ? ', try again' : '';
  return (
    <Animated.View style={[styles.wrap, { transform: [{ translateX: shake }] }]}>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={(accessibilityLabel || String(label ?? '')) + stateText}
        accessibilityState={{ selected: state === 'selected', disabled }}
        style={[
          styles.tile,
          { height, backgroundColor: look.bg, borderColor: look.border, borderWidth: state === 'idle' ? 1.5 : 2.5 },
          state === 'idle' && shadow.soft,
          look.ring && { shadowColor: look.border, shadowOpacity: 0.35, shadowRadius: 0, shadowOffset: { width: 0, height: 0 } },
        ]}>
        {children || <Text maxFontSizeMultiplier={1.2} style={[styles.label, { color: look.fg }]}>{label}</Text>}
        {(state === 'correct' || state === 'wrong') && (
          <View style={[styles.badge, { backgroundColor: state === 'correct' ? palette.mintStrong : palette.oops }]}>
            <Icon name={state === 'correct' ? 'check' : 'close'} size={16} color={state === 'correct' ? palette.white : palette.ink} strokeWidth={3.5} />
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};
const styles = StyleSheet.create({
  wrap: { flex: 1 },
  tile: { borderRadius: radius.card, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fontFamily.display, fontSize: 44 },
  badge: { position: 'absolute', top: -10, right: -10, width: 34, height: 34, borderRadius: 17, borderWidth: 3, borderColor: palette.white, alignItems: 'center', justifyContent: 'center' },
});
export default AnswerTile;
