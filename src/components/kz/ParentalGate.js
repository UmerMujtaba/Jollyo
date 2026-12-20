import React, { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { palette, radius, space } from '../../theme';
import { Body, H2, Label, Title } from './KZText';
import { Icon } from './Icon';

/**
 * Grown-ups-only check, required by Apple (Kids Category) and Google (Families)
 * before purchases, external links, settings changes and extra screen time.
 * Asks a multiplication written in words, which young children can't read or solve.
 */
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const makeQuestion = () => {
  const a = 3 + Math.floor(Math.random() * 7);
  const b = 3 + Math.floor(Math.random() * 7);
  const answer = a * b;
  const opts = new Set([answer]);
  while (opts.size < 4) opts.add(answer + (Math.floor(Math.random() * 9) - 4) * (1 + Math.floor(Math.random() * 3)));
  return { text: `What is ${WORDS[a]} times ${WORDS[b]}?`, answer, options: [...opts].filter(n => n > 0).sort(() => Math.random() - 0.5) };
};

export const ParentalGate = ({ visible, onPass, onCancel, reason = 'This part is for grown-ups.' }) => {
  const [seed, setSeed] = useState(0);
  const [failed, setFailed] = useState(false);
  const q = useMemo(makeQuestion, [seed, visible]);
  const pick = n => {
    if (n === q.answer) {
      setFailed(false);
      onPass && onPass();
    } else {
      setFailed(true);
      setSeed(s => s + 1);
    }
  };
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.scrim}>
        <View style={styles.card} accessibilityViewIsModal>
          <View style={styles.head}>
            <View style={styles.lock}><Icon name="shield" size={22} color={palette.purpleStrong} /></View>
            <Pressable onPress={onCancel} accessibilityRole="button" accessibilityLabel="Close" hitSlop={12}><Icon name="close" size={24} /></Pressable>
          </View>
          <Label style={{ color: palette.purpleStrong }}>FOR GROWN-UPS</Label>
          <H2>{reason}</H2>
          <Title>{q.text}</Title>
          <View style={styles.grid}>
            {q.options.map(n => (
              <Pressable key={n} onPress={() => pick(n)} accessibilityRole="button" accessibilityLabel={String(n)}
                style={({ pressed }) => [styles.opt, pressed && { backgroundColor: palette.skySoft }]}>
                <Title>{n}</Title>
              </Pressable>
            ))}
          </View>
          {failed ? <Body style={{ color: palette.oopsStrong }} accessibilityLiveRegion="polite">Not quite. Here's a new question.</Body> : null}
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: palette.scrim, justifyContent: 'center', padding: space.xl },
  card: { backgroundColor: palette.card, borderRadius: 32, padding: space.xl, gap: space.md },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lock: { width: 44, height: 44, borderRadius: 14, backgroundColor: palette.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md, marginTop: space.sm },
  opt: { width: '47%', height: 64, borderRadius: radius.md, borderWidth: 1.5, borderColor: palette.line, alignItems: 'center', justifyContent: 'center' },
});
export default ParentalGate;
