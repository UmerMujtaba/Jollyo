import React, { useEffect, useRef, useState } from 'react';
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
// How long the "next level" bar takes to fill before the next level starts by itself.
const AUTO_NEXT_MS = 5000;

export const LevelDoneModal = ({ visible, level, sticker, onNext, onHome }) => {
  const pop = useRef(new Animated.Value(0)).current;
  const fill = useRef(new Animated.Value(0)).current;
  const [barW, setBarW] = useState(0);
  const nextRef = useRef(onNext);
  nextRef.current = onNext;
  const fired = useRef(false);
  const goNext = () => {
    if (fired.current) return; // one advance, whether the bar finishes or the button is tapped
    fired.current = true;
    fill.stopAnimation();
    if (nextRef.current) nextRef.current();
  };
  useEffect(() => {
    if (!visible) { fill.stopAnimation(); return undefined; }
    fired.current = false;
    pop.setValue(0);
    fill.setValue(0);
    Animated.timing(pop, { toValue: 1, duration: 420, easing: Easing.out(Easing.back(1.6)), useNativeDriver: true }).start();
    // The bar fills while the child enjoys the sticker; when it's full the next level starts.
    const anim = Animated.timing(fill, { toValue: 1, duration: AUTO_NEXT_MS, delay: 600, easing: Easing.linear, useNativeDriver: true });
    anim.start(({ finished }) => { if (finished) goNext(); });
    return () => anim.stop();
  }, [visible, pop, fill]); // eslint-disable-line react-hooks/exhaustive-deps
  const home = () => { fired.current = true; fill.stopAnimation(); if (onHome) onHome(); };
  return (
    <Modal visible={!!visible} animationType="fade" transparent statusBarTranslucent onRequestClose={home}>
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
          <View style={styles.next} accessibilityLabel={`Level ${level + 1} starts in a moment`} accessibilityLiveRegion="polite">
            <Label style={styles.nextLabel}>{`Level ${level + 1} is starting…`}</Label>
            <View style={styles.track} onLayout={e => setBarW(e.nativeEvent.layout.width)}>
              <Animated.View style={[styles.bar, { width: barW, transform: [{ translateX: fill.interpolate({ inputRange: [0, 1], outputRange: [-barW, 0] }) }] }]} />
            </View>
          </View>
          <View style={{ alignSelf: 'stretch', gap: space.md, marginTop: space.xs || 4 }}>
            <KZButton title={`Play level ${level + 1} now`} variant="sun" onPress={goNext} />
            <KZButton title="Home" variant="ghost" icon="games" onPress={home} />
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
  next: { alignSelf: 'stretch', gap: 6, marginTop: space.sm },
  nextLabel: { textAlign: 'center', color: palette.inkMuted, fontSize: 14 },
  track: { height: 14, borderRadius: 7, backgroundColor: palette.sunken, overflow: 'hidden' },
  bar: { height: 14, borderRadius: 7, backgroundColor: palette.mint },
});
export default LevelDoneModal;
