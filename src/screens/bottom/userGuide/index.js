import React, { useRef, useState } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyLg, GoldStar, Hero, HeroDecor, Icon, IconButton, Kiddu, KZButton, Label, PaletteArt, SubjectArt, TrophyArt } from '../../../components/kz';
import { palette, radius, space } from '../../../theme';

// The five guide steps from the design (Guide 1–5): short words, big pictures.
const STEPS = [
  { title: 'Pick a game', sub: 'Tap a big card to start playing.', soft: palette.skySoft, accent: palette.sky, art: 'tiles' },
  { title: 'Draw and save', sub: 'Make a picture and keep it forever.', soft: palette.coralSoft, accent: palette.coral, art: 'draw' },
  { title: 'Say it out loud', sub: 'Tap the mic and say the word.', soft: palette.mintSoft, accent: palette.mint, art: 'mic' },
  { title: 'Listen and tap', sub: 'Hear the question, then tap your answer.', soft: palette.sunSoft, accent: palette.sun, art: 'listen' },
  { title: 'Collect stickers', sub: 'Win a sticker every time you finish!', soft: palette.purpleSoft, accent: palette.purple, art: 'stickers' },
];
const TILE_TINTS = [palette.skySoft, palette.sunSoft, palette.coralSoft, palette.mintSoft];

const StepArt = ({ kind, accent }) => {
  if (kind === 'tiles') {
    return (
      <View style={styles.grid}>
        {['Alphabets', 'Numbers', 'Shapes', 'Animals'].map((t, k) => (
          <View key={t} style={[styles.tile, { backgroundColor: TILE_TINTS[k] }, k === 1 && { borderWidth: 4, borderColor: '#fff' }]}>
            <SubjectArt subject={t} size={60} />
          </View>
        ))}
      </View>
    );
  }
  if (kind === 'draw') return <View style={[styles.bigCard, { transform: [{ rotate: '-6deg' }] }]}><PaletteArt size={130} /></View>;
  if (kind === 'mic') return <View style={[styles.circle, { backgroundColor: accent, borderWidth: 16, borderColor: 'rgba(255,255,255,0.6)' }]}><Icon name="speak" size={96} strokeWidth={2.4} /></View>;
  if (kind === 'listen') return <View style={[styles.circle, { backgroundColor: '#fff' }]}><Icon name="speaker" size={100} strokeWidth={2.4} /></View>;
  return (
    <View style={{ alignItems: 'center' }}>
      <TrophyArt size={150} />
      <View style={{ flexDirection: 'row', gap: 6, marginTop: -6 }}><GoldStar size={36} /><GoldStar size={46} /><GoldStar size={36} /></View>
    </View>
  );
};

// Swipeable step-by-step guide with big pictures and short text.
const UserGuide = ({ navigation }) => {
  const { width, height } = useWindowDimensions();
  const heroH = Math.min(520, Math.round(height * 0.57));
  const insets = useSafeAreaInsets();
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const n = STEPS.length;
  const last = i === n - 1;
  const next = () => {
    if (last) return navigation.goBack();
    setI(i + 1);
    ref.current?.scrollToIndex({ index: i + 1 });
  };
  return (
    <View style={styles.root}>
      <FlatList
        ref={ref}
        data={STEPS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={it => it.title}
        getItemLayout={(_, k) => ({ length: width, offset: width * k, index: k })}
        onMomentumScrollEnd={e => setI(Math.round(e.nativeEvent.contentOffset.x / width))}
        onScroll={e => {
          const k = Math.round(e.nativeEvent.contentOffset.x / width);
          if (k !== i && k >= 0 && k < n) setI(k);
        }}
        scrollEventThrottle={32}
        renderItem={({ item, index }) => (
          <View style={{ width }}>
            <View style={[styles.hero, { backgroundColor: item.soft, height: heroH }]}>
              <HeroDecor width={width} height={heroH} accent={item.accent} />
              <View style={[styles.artWrap, { paddingTop: insets.top + 60 }]}><StepArt kind={item.art} accent={item.accent} /></View>
              <View style={[styles.kiddu, { top: heroH - 120 }]}><Kiddu pose={index % 2 ? 'cheer' : 'wave'} size={110} accessibilityLabel="" /></View>
            </View>
            <View style={styles.copy}>
              <Hero style={styles.center}>{item.title}</Hero>
              <BodyLg style={styles.center}>{item.sub}</BodyLg>
            </View>
          </View>
        )}
      />
      <View style={[styles.top, { top: insets.top + space.sm }]}>
        <IconButton icon="close" onPress={() => navigation.goBack()} accessibilityLabel="Close guide" />
        <View style={styles.chip}><Label>{`Step ${i + 1} of ${n}`}</Label></View>
      </View>
      <View style={[styles.footer, { paddingBottom: insets.bottom + space.xl }]}>
        <View style={styles.dots}>{STEPS.map((_, k) => <View key={k} style={[styles.dot, k === i && styles.dotOn]} />)}</View>
        <KZButton title={last ? 'Done' : 'Next'} icon={last ? undefined : 'arrow'} onPress={next} />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  hero: { height: 520, borderBottomLeftRadius: 56, borderBottomRightRadius: 56, overflow: 'hidden' },
  artWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  grid: { width: 220, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { width: 104, height: 100, borderRadius: 28, alignItems: 'center', justifyContent: 'center', elevation: 3, shadowColor: palette.ink, shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 8 } },
  bigCard: { width: 200, height: 200, borderRadius: 40, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', elevation: 4 },
  circle: { width: 200, height: 200, borderRadius: 100, alignItems: 'center', justifyContent: 'center' },
  kiddu: { position: 'absolute', right: 6, top: 400 },
  copy: { paddingHorizontal: 32, paddingTop: 36, gap: 10, alignItems: 'center' },
  center: { textAlign: 'center' },
  top: { position: 'absolute', left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: { backgroundColor: palette.card, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8 },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: space.xl, gap: space.xl, backgroundColor: palette.page, paddingTop: space.md },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: palette.line },
  dotOn: { width: 34, backgroundColor: palette.skyStrong },
});
export default UserGuide;
