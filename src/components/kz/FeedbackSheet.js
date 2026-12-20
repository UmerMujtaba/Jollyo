import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette, space } from '../../theme';
import { Body, H2 } from './KZText';
import { KZButton } from './KZButton';
import { Icon } from './Icon';
import { Kiddu } from './Kiddu';

/**
 * Slide-up result panel after an answer.
 * kind: 'correct' | 'oops'. Announces the result to screen readers.
 */
export const FeedbackSheet = ({ visible, kind = 'correct', title, message, actionLabel, onAction }) => {
  const insets = useSafeAreaInsets();
  const y = useRef(new Animated.Value(300)).current;
  useEffect(() => {
    Animated.spring(y, { toValue: visible ? 0 : 300, useNativeDriver: true, bounciness: 4 }).start();
    if (visible) AccessibilityInfo.announceForAccessibility(`${title}. ${message || ''}`);
  }, [visible, y, title, message]);
  if (!visible) return null;
  const ok = kind === 'correct';
  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      style={[styles.sheet, { paddingBottom: insets.bottom + space.xl, backgroundColor: ok ? palette.mintSoft : palette.oopsSoft, transform: [{ translateY: y }] }]}>
      <View style={styles.row}>
        {ok ? (
          <View style={styles.okIcon}><Icon name="check" size={28} strokeWidth={3.5} /></View>
        ) : (
          <View style={styles.kiddu}><Kiddu pose="wave" size={72} accessibilityLabel="" /></View>
        )}
        <View style={styles.flex}>
          <H2 style={{ color: ok ? palette.mintStrong : palette.oopsStrong }}>{title}</H2>
          {message ? <Body style={{ color: ok ? palette.mintStrong : palette.oopsStrong }}>{message}</Body> : null}
        </View>
      </View>
      <KZButton title={actionLabel || (ok ? 'Continue' : 'Try again')} variant={ok ? 'mint' : 'oops'} icon={ok ? undefined : 'undo'} onPress={onAction} />
    </Animated.View>
  );
};
const styles = StyleSheet.create({
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, borderTopLeftRadius: 36, borderTopRightRadius: 36, padding: space.xl, gap: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  flex: { flex: 1 },
  okIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' },
  kiddu: { marginVertical: -12 },
});
export default FeedbackSheet;
