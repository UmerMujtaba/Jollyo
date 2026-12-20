import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette, space } from '../../theme';
import { IconButton } from './IconButton';
import { ProgressBar } from './ProgressBar';
import { Label, Title } from './KZText';

/**
 * Top app bar. Either a title, or a progress bar with caption ("4/12").
 * mode: 'back' | 'close'
 */
export const TopBar = ({ title, progress, caption, color = palette.sky, onBack, mode = 'back', right }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingTop: insets.top + space.sm }]}>
      {onBack ? <IconButton icon={mode === 'close' ? 'close' : 'back'} onPress={onBack} accessibilityLabel={mode === 'close' ? 'Close' : 'Go back'} /> : null}
      {typeof progress === 'number' ? (
        <View style={styles.progressRow}>
          <ProgressBar value={progress} color={color} accessibilityLabel="Lesson progress" />
          {caption ? <Label>{caption}</Label> : null}
        </View>
      ) : (
        <Title style={styles.title} numberOfLines={1}>{title}</Title>
      )}
      {right}
    </View>
  );
};
const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingHorizontal: 20, paddingBottom: space.sm },
  progressRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space.md },
  title: { flex: 1 },
});
export default TopBar;
