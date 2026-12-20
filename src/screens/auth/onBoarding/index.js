import React, { useRef, useState } from 'react';
import { FlatList, Pressable, StatusBar, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenNames } from '../../../constants/strings';
import { navigate } from '../../../navigationHandler/navigationRef';
import {
  AnimalFace, AppleArt, BodyLg, Hero, Icon, Kiddu, KZButton, Label, LettersArt, NumbersArt, ShapesArt, StarArt, Title, TrophyArt,
} from '../../../components/kz';
import { palette, radius, space } from '../../../theme';

const SLIDES = [
  { key: 'easy', title: 'Easy Learning', text: 'Letters, numbers, shapes and animals, one fun game at a time.', soft: palette.skySoft, accent: palette.sky, pose: 'wave' },
  { key: 'help', title: 'Learn With Help', text: 'Kiddu listens, cheers and helps you say every word.', soft: palette.mintSoft, accent: palette.mint, pose: 'cheer' },
  { key: 'rewards', title: 'Get Rewards', text: 'Play, learn and fill your sticker book!', soft: palette.sunSoft, accent: palette.sun, pose: 'cheer' },
];

// Floating illustrations around Kiddu, positioned as in the design (390 × 520 hero).
const Decor = ({ slide, sx, sy }) => {
  const at = (x, y, extra) => ({ position: 'absolute', left: x * sx, top: y * sy, ...extra });
  const atR = (r, y, extra) => ({ position: 'absolute', right: r * sx, top: y * sy, ...extra });
  const sticker = (bg, child, s = 84) => (
    <View style={[styles.sticker, { backgroundColor: bg, width: s * sx, height: s * sx, borderRadius: (s * sx) / 2 }]}>{child}</View>
  );
  if (slide === 'easy') {
    return (
      <>
        <View style={at(26, 118, { transform: [{ rotate: '-12deg' }] })}><LettersArt size={84 * sx} /></View>
        <View style={atR(22, 128, { transform: [{ rotate: '10deg' }] })}><NumbersArt size={80 * sx} /></View>
        <View style={atR(40, 396)}><ShapesArt size={64 * sx} /></View>
      </>
    );
  }
  if (slide === 'help') {
    return (
      <>
        <View style={[atR(22, 118), styles.bubble]}>
          <AppleArt size={34 * sx} />
          <Title>Apple!</Title>
        </View>
        <View style={[at(28, 124), styles.micDot, { width: 64 * sx, height: 64 * sx, borderRadius: 32 * sx }]}>
          <Icon name="speak" size={30 * sx} />
        </View>
        <View style={[at(46, 380), styles.wave]}>
          {[18, 34, 24, 40].map((h, i) => <View key={i} style={[styles.bar, { height: h * sx }]} />)}
        </View>
      </>
    );
  }
  return (
    <>
      <View style={at(26, 120, { transform: [{ rotate: '-12deg' }] })}>{sticker(palette.coral, <AnimalFace kind="cat" size={62 * sx} />)}</View>
      <View style={atR(30, 120, { transform: [{ rotate: '10deg' }] })}>{sticker(palette.mint, <AnimalFace kind="frog" size={62 * sx} />)}</View>
      <View style={atR(36, 382, { transform: [{ rotate: '-6deg' }] })}>{sticker(palette.purple, <StarArt size={40 * sx} color="#fff" edge="#fff" />, 72)}</View>
      <View style={at(40, 380)}><TrophyArt size={70 * sx} /></View>
    </>
  );
};

const OnBoardingScreen = () => {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const listRef = useRef(null);
  const [index, setIndex] = useState(0);
  const heroH = Math.min(height * 0.58, 520);
  const last = index === SLIDES.length - 1;

  const next = () => {
    if (last) return navigate(ScreenNames.loginScreen);
    // onMomentumScrollEnd doesn't fire for programmatic scrolls on Android, so update the index here too.
    setIndex(index + 1);
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={s => s.key}
        onMomentumScrollEnd={e => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        onScroll={e => {
          const i = Math.round(e.nativeEvent.contentOffset.x / width);
          if (i !== index && i >= 0 && i < SLIDES.length) setIndex(i);
        }}
        scrollEventThrottle={32}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        renderItem={({ item }) => (
          <View style={{ width }}>
            <View style={[styles.hero, { height: heroH, backgroundColor: item.soft }]}>
              <View style={[styles.blob, { backgroundColor: item.accent }]} />
              <View style={[styles.blob2, { backgroundColor: item.accent }]} />
              <View style={[styles.shadow, { backgroundColor: item.accent, top: 430 * (heroH / 520), left: (width - 200 * (width / 390)) / 2, width: 200 * (width / 390) }]} />
              <View style={{ position: 'absolute', top: 150 * (heroH / 520), alignSelf: 'center' }}>
                <Kiddu pose={item.pose} size={Math.min(280 * (width / 390), heroH * 0.54)} accessibilityLabel="Kiddu" />
              </View>
              <Decor slide={item.key} sx={width / 390} sy={heroH / 520} />
            </View>
            <View style={styles.copy}>
              <Hero style={styles.center} accessibilityRole="header">{item.title}</Hero>
              <BodyLg style={styles.center}>{item.text}</BodyLg>
            </View>
          </View>
        )}
      />
      <View style={[styles.topRow, { top: insets.top + space.sm }]} pointerEvents="box-none">
        <View style={styles.chip}><Label>{`${index + 1} of ${SLIDES.length}`}</Label></View>
        {!last ? (
          <Pressable onPress={() => navigate(ScreenNames.loginScreen)} accessibilityRole="button" hitSlop={12} style={styles.skip}>
            <Label style={{ color: palette.skyStrong, fontSize: 16 }}>Skip</Label>
          </Pressable>
        ) : null}
      </View>
      <View style={[styles.footer, { paddingBottom: insets.bottom + space.xl }]}>
        <View style={styles.dots} accessibilityLabel={`Slide ${index + 1} of ${SLIDES.length}`}>
          {SLIDES.map((s, i) => <View key={s.key} style={[styles.dot, i === index && styles.dotOn]} />)}
        </View>
        <KZButton title={last ? 'Get Started' : 'Next'} icon={last ? undefined : 'arrow'} onPress={next} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  hero: { borderBottomLeftRadius: 56, borderBottomRightRadius: 56, overflow: 'hidden' },
  shadow: { position: 'absolute', height: 24, borderRadius: 12, opacity: 0.25 },
  sticker: { borderWidth: 5, borderColor: palette.white, alignItems: 'center', justifyContent: 'center' },
  bubble: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: palette.card, borderRadius: 22, borderBottomLeftRadius: 6, paddingHorizontal: 16, paddingVertical: 10 },
  micDot: { backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bar: { width: 9, borderRadius: 9, backgroundColor: '#38B383' },
  blob: { position: 'absolute', width: 240, height: 240, borderRadius: 120, right: -60, top: -60, opacity: 0.18 },
  blob2: { position: 'absolute', width: 180, height: 180, borderRadius: 90, left: -60, bottom: -40, opacity: 0.14 },
  copy: { paddingHorizontal: space.xxl, paddingTop: space.xl, gap: space.sm },
  center: { textAlign: 'center' },
  topRow: { position: 'absolute', left: space.xl, right: space.xl, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: { backgroundColor: palette.card, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8 },
  skip: { minHeight: 44, justifyContent: 'center', paddingHorizontal: space.sm },
  footer: { paddingHorizontal: space.xl, gap: space.xl },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: palette.line },
  dotOn: { width: 34, backgroundColor: palette.skyStrong },
});

export default OnBoardingScreen;
