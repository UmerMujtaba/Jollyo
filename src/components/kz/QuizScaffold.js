import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Tts from 'react-native-tts';
import { palette, space } from '../../theme';
import { FeedbackSheet } from './FeedbackSheet';
import { IconButton } from './IconButton';
import { H2, Label } from './KZText';
import { TopBar } from './TopBar';

export const speak = text => {
  try {
    // Every Tts call can reject (no engine / no voice data): never let that surface as an error.
    const quiet = p => (p && typeof p.catch === 'function' ? p.catch(() => {}) : p);
    quiet(Tts.stop());
    quiet(Tts.setDefaultRate(0.42, true));
    quiet(Tts.speak(String(text)));
  } catch (e) {
    // TTS unavailable: the question is still on screen.
  }
};

/**
 * Shared quiz template (Numbers, Shapes, Animals, Mixed Quiz), matching the design:
 * close + thick progress "4/12", subject label, big question with speaker,
 * illustration panel on the subject tint, 2-column answer tiles, slide-up result sheet.
 */
export const QuizScaffold = ({
  index, total, color = palette.sky, soft = palette.skySoft, subject, question, onClose,
  visual, answers, feedback, onFeedbackAction, children, speakText,
}) => (
  <View style={styles.root}>
    <TopBar onBack={onClose} mode="close" progress={total ? index / total : 0} caption={`${index}/${total}`} color={color} />
    <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
      <View style={styles.qRow}>
        <View style={styles.flex}>
          {subject ? <Label style={{ color: palette.inkMuted }}>{subject}</Label> : null}
          <H2 accessibilityRole="header">{question}</H2>
        </View>
        <IconButton icon="speaker" tint={soft} onPress={() => speak(speakText || question)} accessibilityLabel="Hear the question" />
      </View>
      {visual ? (
        <View style={[styles.panel, { backgroundColor: soft }]}>
          <View style={styles.blobA} pointerEvents="none" /><View style={styles.blobB} pointerEvents="none" />
          {visual}
        </View>
      ) : null}
      <View style={styles.grid}>
        {React.Children.map(answers, child => (child ? <View style={styles.cell}>{child}</View> : null))}
      </View>
    </ScrollView>
    {children}
    <FeedbackSheet
      visible={!!feedback}
      kind={feedback?.kind}
      title={feedback?.title}
      message={feedback?.message}
      actionLabel={feedback?.actionLabel}
      onAction={onFeedbackAction}
    />
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  body: { paddingHorizontal: space.xl, paddingTop: space.sm, paddingBottom: 260 },
  qRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  flex: { flex: 1 },
  panel: { marginTop: 14, borderRadius: 28, minHeight: 190, paddingVertical: 16, paddingHorizontal: 30, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignContent: 'center', justifyContent: 'center', columnGap: 10, rowGap: 4, overflow: 'hidden' },
  blobA: { position: 'absolute', width: 170, height: 170, borderRadius: 85, backgroundColor: 'rgba(255,255,255,0.55)', right: -60, top: -70 },
  blobB: { position: 'absolute', width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.4)', left: -30, bottom: -40 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: space.xl, rowGap: 16 },
  cell: { width: '47.5%' },
});
export default QuizScaffold;
