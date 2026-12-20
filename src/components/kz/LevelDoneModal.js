import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Modal, StyleSheet, View } from 'react-native';
import Svg, { Path, G } from 'react-native-svg';
import { palette, space } from '../../theme';
import { KZButton } from './KZButton';
import { BodyLg, H1, Label } from './KZText';
import { Kiddu } from './Kiddu';
import { StickerArt } from './StickerArt';

const Rays = ({ size = 280 }) => (
  <Svg width={size} height={size} viewBox="-100 -100 200 200">
    <G fill={palette.sun} opacity={0.35}>
      {Array.from({ length: 12 }).map((_, i) => (
        <Path key={i} d="M-9 -100 L9 -100 L0 0Z" transform={`rotate(${i * 30})`} />
      ))}
    </G>
  </Svg>
);

/**
 * End of a level (design: "You earned a sticker!"). With a sticker it shows the sticker
 * on sun rays; when the set is already full it shows Kiddu cheering.
 */
export const LevelDoneModal = ({ visible, level, sticker, onNext, onHome }) => {
  const pop = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (visible) {
      pop.setValue(0);
      Animated.timing(pop, { toValue: 1, duration: 420, easing: Easing.out(Easing.back(1.6)), useNativeDriver: true }).start();
    }
  }, [visible, pop]);
  return (
    <Modal visible={!!visible} animationType="fade" transparent statusBarTranslucent onRequestClose={onHome}>
      <View style={styles.scrim}>
        <View style={styles.card} accessibilityViewIsModal>
          <View style={styles.top} pointerEvents="none">
            <View style={styles.rays}><Rays /></View>
            <Animated.View style={{ transform: [{ scale: pop }, { rotate: '-6deg' }] }}>
              {sticker ? <StickerArt stickerKey={sticker.key} size={150} /> : <Kiddu pose="cheer" size={150} accessibilityLabel="" />}
            </Animated.View>
          </View>
          <View style={styles.tag}><Label style={{ fontSize: 12 }}>{sticker ? 'NEW STICKER' : `LEVEL ${level} DONE`}</Label></View>
          <H1 style={styles.center}>{sticker ? 'You earned a sticker!' : 'Level complete!'}</H1>
          <BodyLg style={[styles.center, { color: palette.inkMuted }]}>
            {sticker ? `${sticker.name} joins your book.` : `Great job! Level ${level + 1} is ready.`}
          </BodyLg>
          <View style={{ alignSelf: 'stretch', gap: space.md, marginTop: space.sm }}>
            <KZButton title={`Play level ${level + 1}`} variant="sun" onPress={onNext} />
            <KZButton title="Home" variant="ghost" icon="games" onPress={onHome} />
          </View>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: palette.scrim, justifyContent: 'center', padding: space.xl },
  card: { backgroundColor: palette.card, borderRadius: 36, padding: space.xl, paddingTop: 0, alignItems: 'center', gap: space.md },
  top: { height: 120, width: '100%', alignItems: 'center', justifyContent: 'flex-end' },
  rays: { position: 'absolute', top: -150, alignSelf: 'center' },
  tag: { backgroundColor: palette.sun, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginTop: 8 },
  center: { textAlign: 'center' },
});
export default LevelDoneModal;
