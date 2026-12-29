import { Avatar } from '../../../components/kz/Avatar';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StatusBar, StyleSheet, View, useWindowDimensions } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useDispatch, useSelector } from 'react-redux';
import { lessonsFrom } from '../../../redux/slices/alphabetsExerciseSlice';

import { AnimalFace, Icon, InlineError, Kiddu, KZButton, KZCard, Label, ShapeArt, TAB_BAR_SPACE, Title, tabBarBottom } from '../../../components/kz';
import { ScreenNames } from '../../../constants/strings';
import { useSound } from '../../../hooks';
import { soundAssets } from '../../../constants';
import { setUserData } from '../../../redux/slices/userDataSlice';
import { KidSafeBanner } from '../../../services/ads/KidSafeBanner';
import { friendlyMessage, withRetry } from '../../../services/net/withRetry';
import { palette, radius, shadow, space } from '../../../theme';
import { REWARD_KEYS } from '../../../games/stickers';

// ---- Map, in design units (390 × 1010), drawn as in the Home artboard.
// Bottom → top is the journey: Number Forest → Animal Jungle → Letter Town.
const MAP_H = 1480; // extra land under Number Forest so its tag clears the Up next card
const ROAD_TOP = 'M210 600 C150 570 90 530 130 480 C180 420 330 400 270 340 C210 280 100 250 170 190';
// Stops sit on the curve ends, evenly spaced (190 apart): 960, 770, 580, 390, 200.
const ROAD = 'M200 960 C90 930 70 820 140 770 C220 720 330 650 250 580 C170 520 90 460 150 390 C200 340 260 260 210 200';
// The learning journey from the plan, bottom → top:
// Number Forest → Shape Beach → Animal Jungle → Letter Town → Quiz Castle.
// Each place is one level on the road. Finished places get a gold star, the first
// unfinished one is the big glowing stop where Kiddu waits, later ones are still
// open (kids are never locked out) but shown quieter.
const OFF = 400; // the first five places moved down to make room for three new ones at the top
const PLACES = [
  { key: 'numbers', game: 'numbers', place: 'Number Forest', label: '1', x: 200, y: 958 + OFF, ring: palette.sun, dot: palette.sun, screen: ScreenNames.numbersExerciseScreen, },
  { key: 'shapes', game: 'shapes', place: 'Shape Beach', label: 'shape', x: 140, y: 770 + OFF, ring: palette.coral, dot: palette.coral, screen: ScreenNames.shapesExerciseScreen, },
  { key: 'animals', game: 'animals', place: 'Animal Jungle', label: 'animal', x: 250, y: 580 + OFF, ring: palette.mint, dot: palette.mint, screen: ScreenNames.animalsExerciseScreen, },
  { key: 'letters', place: 'Letter Town', label: 'letter', x: 150, y: 390 + OFF, ring: palette.sky, dot: palette.sky, screen: ScreenNames.alphabetExerciseScreen, },
  { key: 'quiz', game: 'quiz', place: 'Quiz Castle', label: 'castle', x: 210, y: 200 + OFF, ring: palette.purple, dot: palette.purple, screen: ScreenNames.kidsGameExerciseScreen, },
  { key: 'match', game: 'match', place: 'Match Meadow', label: 'match', x: 130, y: 480, ring: palette.mint, dot: palette.mint, screen: ScreenNames.matchItScreen, },
  { key: 'odd', game: 'odd', place: 'Puzzle Hills', label: 'odd', x: 270, y: 340, ring: palette.sun, dot: palette.sunEdge, screen: ScreenNames.oddOneOutScreen, kiddu: 'left' },
  { key: 'listen', game: 'listen', place: 'Echo Lake', label: 'listen', x: 170, y: 190, ring: palette.sky, dot: palette.sky, screen: ScreenNames.listenFindScreen, kiddu: 'left' },
];

const Tree = ({ x, y, s = 1, c = palette.mint }) => (
  <G transform={`translate(${x} ${y}) scale(${s})`}>
    <Rect x={-4} y={10} width={8} height={18} rx={3} fill="#C98A4B" />
    <Circle cx={0} cy={0} r={18} fill={c} />
    <Circle cx={-6} cy={-6} r={7} fill="#fff" opacity={0.25} />
  </G>
);
const Hut = ({ x, y, wall, roof }) => (
  <G transform={`translate(${x} ${y})`}>
    <Rect x={-16} y={-6} width={32} height={26} rx={5} fill={wall} />
    <Path d="M-22 -4 L0 -24 L22 -4Z" fill={roof} stroke={roof} strokeWidth={5} strokeLinejoin="round" />
    <Rect x={-5} y={6} width={10} height={14} rx={3} fill={palette.ink} />
  </G>
);
const Tile = ({ x, y, ch, bg }) => (
  <G transform={`translate(${x} ${y}) rotate(-8)`}>
    <Rect x={-15} y={-15} width={30} height={30} rx={8} fill={bg} />
    <SvgText x={0} y={8} textAnchor="middle" fontFamily="Baloo2-ExtraBold" fontSize={20} fill={palette.ink}>{ch}</SvgText>
  </G>
);

const Castle = ({ x, y }) => (
  <G transform={`translate(${x} ${y})`}>
    <Rect x={-34} y={-10} width={68} height={46} rx={6} fill="#fff" />
    <Rect x={-44} y={-34} width={22} height={70} rx={5} fill={palette.purple} />
    <Rect x={22} y={-34} width={22} height={70} rx={5} fill={palette.purple} />
    <Path d="M-48 -32 L-33 -56 L-18 -32Z M18 -32 L33 -56 L48 -32Z" fill={palette.coral} />
    <Path d="M-14 -10 L0 -34 L14 -10Z" fill={palette.sun} />
    <Path d="M-10 36 V18 A10 10 0 0 1 10 18 V36Z" fill={palette.ink} />
    <Path d="M-33 -56 V-70 L-22 -65 L-33 -60" fill={palette.sun} stroke={palette.ink} strokeWidth={2} />
  </G>
);

// Small castle for the Quiz Castle stop (instead of a "?").
const MiniCastle = ({ size = 34 }) => (
  <Svg width={size} height={size} viewBox="-50 -74 100 112">
    <Rect x={-34} y={-10} width={68} height={46} rx={6} fill="#fff" stroke={palette.line} strokeWidth={3} />
    <Rect x={-44} y={-34} width={22} height={70} rx={5} fill={palette.purple} />
    <Rect x={22} y={-34} width={22} height={70} rx={5} fill={palette.purple} />
    <Path d="M-48 -32 L-33 -56 L-18 -32Z M18 -32 L33 -56 L48 -32Z" fill={palette.coral} />
    <Path d="M-14 -10 L0 -34 L14 -10Z" fill={palette.sun} />
    <Path d="M-10 36 V18 A10 10 0 0 1 10 18 V36Z" fill={palette.ink} />
  </Svg>
);

// Match Meadow stop: two dots joined by a line.
const MatchMark = ({ size = 38 }) => (
  <Svg width={size} height={size} viewBox="0 0 40 40">
    <Rect x={2} y={4} width={14} height={14} rx={4} fill={palette.sun} />
    <Circle cx={30} cy={29} r={8} fill={palette.coral} />
    <Path d="M14 14 L26 26" stroke={palette.skyStrong} strokeWidth={4} strokeLinecap="round" />
  </Svg>
);

// The original light road: white path with soft dashes.
const RoadPath = ({ d }) => (
  <G>
    <Path d={d} fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" />
    <Path d={d} fill="none" stroke={palette.line} strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" />
  </G>
);

const MapArt = ({ width, scale }) => (
  <Svg width={width} height={MAP_H * scale} viewBox={`0 0 390 ${MAP_H}`} style={StyleSheet.absoluteFill}>
    {/* New lands at the top: Echo Lake, Puzzle Hills, Match Meadow */}
    <Path d="M0 0 H390 V300 C260 330 120 270 0 310Z" fill={palette.skySoft} />
    <Path d="M0 250 C120 225 260 275 390 240 V560 H0Z" fill={palette.sunSoft} />
    <Path d="M0 400 C120 375 260 425 390 390 V580 H0Z" fill={palette.mintSoft} />
    <Ellipse cx={300} cy={150} rx={70} ry={30} fill="#BFE0FF" />
    <Ellipse cx={290} cy={144} rx={30} ry={8} fill="#fff" opacity={0.7} />
    <Path d="M20 300 Q60 250 100 300Z M300 290 Q340 236 380 290Z" fill="#F7D774" />
    <G transform="translate(330 460)"><Circle r={6} fill={palette.coral} /><Circle cx={-14} cy={10} r={5} fill={palette.purple} /><Circle cx={12} cy={14} r={5} fill={palette.sun} /></G>
    <Tree x={40} y={540} s={0.8} /><Tree x={350} y={530} s={0.9} c="#38B383" />
    <G transform={`translate(0 ${OFF})`}>
    <Path d="M0 140 C120 115 260 165 390 130 V285 C260 315 120 255 0 295Z" fill={palette.purpleSoft} />
    <Path d="M0 295 C120 255 260 315 390 285 V475 C260 505 120 445 0 485Z" fill={palette.skySoft} />
    <Path d="M0 485 C120 445 260 505 390 475 V665 C260 695 120 645 0 675Z" fill={palette.mintSoft} />
    <Path d="M0 675 C120 645 260 695 390 665 V855 C260 880 120 835 0 865Z" fill={palette.coralSoft} />
    <Path d="M0 865 C120 835 260 880 390 855 V1080 H0Z" fill={palette.sunSoft} />
    <Castle x={322} y={210} />
    <G fill="#fff" opacity={0.9}><Ellipse cx={70} cy={175} rx={30} ry={10} /><Ellipse cx={90} cy={167} rx={18} ry={12} /></G>
    <Hut x={330} y={350} wall={palette.sun} roof={palette.coral} />
    <Hut x={350} y={420} wall="#fff" roof={palette.sky} />
    <Hut x={44} y={330} wall={palette.coralSoft} roof={palette.purple} />
    <Tile x={300} y={462} ch="A" bg="#fff" /><Tile x={334} y={452} ch="b" bg={palette.sun} />
    <Tree x={345} y={540} /><Tree x={360} y={652} s={0.8} c="#38B383" /><Tree x={40} y={560} />
    <Tree x={72} y={604} s={0.75} c="#38B383" /><Tree x={50} y={650} s={0.7} />
    <G transform="translate(44 716)"><Circle r={14} fill={palette.coral} opacity={0.8} /></G>
    <G transform="translate(336 800) rotate(-10)"><Rect x={-12} y={-12} width={24} height={24} rx={5} fill={palette.sun} /></G>
    <Path d="M320 706 L334 730 H306Z" fill={palette.sky} />
    <Tile x={60} y={950} ch="1" bg="#fff" /><Tile x={96} y={972} ch="2" bg={palette.sky} /><Tile x={340} y={960} ch="3" bg={palette.coral} />
    <RoadPath d={ROAD} />
    </G>
    {/* Quiz Castle → Match Meadow → Puzzle Hills → Echo Lake (drawn last so no land covers it) */}
    <RoadPath d={ROAD_TOP} />
  </Svg>
);

const StarBadge = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Path d="M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9z" fill={palette.sun} stroke={palette.sunEdge} strokeWidth={1.4} strokeLinejoin="round" />
  </Svg>
);

const dayKey = d => d.toISOString().slice(0, 10);
const streakFrom = dates => {
  const set = new Set(dates || []);
  let n = 0;
  const d = new Date();
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1); // today not played yet: streak from yesterday
  while (set.has(dayKey(d))) { n += 1; d.setDate(d.getDate() - 1); }
  return n;
};

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scale = width / 390;
  const playSound = useSound(soundAssets.click);
  const userId = auth().currentUser?.uid;
  const { username, avatar, gender } = useSelector(s => s.userReducer);
  const spokenWords = useSelector(s => s.alphabetsExerciseReducer?.spoken);
  const lessons = useMemo(() => lessonsFrom(spokenWords), [spokenWords]);
  const [loadError, setLoadError] = useState(null);
  const playedDates = useSelector(s => s.timerReducer?.playedDates || []);
  const rewards = useSelector(s => s.rewardsReducer || {});
  const streak = useMemo(() => streakFrom(playedDates), [playedDates]);
  const stars = useMemo(() => REWARD_KEYS
    .reduce((n, k) => n + (Array.isArray(rewards[k]) ? rewards[k].length : 0), 0), [rewards]);

  const fetchUserData = useCallback(async () => {
    if (!userId) return;
    setLoadError(null);
    try {
      const doc = await withRetry(() => firestore().collection('users').doc(userId).get(), { retries: 2, label: 'profile' });
      if ((typeof doc.exists === 'function' ? doc.exists() : doc.exists)) {
        const d = doc.data() || {};
        // Only replace the cached profile with a finished one (a new account's doc holds just the email).
        if (d.username) dispatch(setUserData({ username: d.username, gender: d.gender, age: d.age, avatar: d.avatar }));
      }
    } catch (e) {
      // Cached profile (redux-persist) keeps the screen usable; show a gentle retry.
      if (!username) setLoadError(friendlyMessage(e));
    }
  }, [userId, dispatch]);

  useEffect(() => { fetchUserData(); }, [fetchUserData]);

  const alphabet = useMemo(() => {
    const done = lessons.filter(l => (l.progress || 0) >= (l.exercises?.length || 10)).length;
    const next = lessons.find(l => (l.progress || 0) < (l.exercises?.length || 10));
    return { done, total: lessons.length || 26, nextLetter: next?.letter || 'A' };
  }, [lessons]);

  const go = screen => {
    if (playSound) playSound();
    navigation.navigate(screen);
  };

  // Level progress for each place (all kept on the phone, so it works offline).
  // Games never end: a place is "done" once its first level is finished; the stop shows the level.
  const progress = useSelector(st => st.gameProgressReducer || {});
  const levels = useMemo(() => {
    const info = {};
    PLACES.forEach(p => {
      if (p.key === 'letters') {
        info[p.key] = { done: alphabet.done >= alphabet.total, step: alphabet.done, total: alphabet.total, level: null };
      } else {
        const g = progress[p.game] || { level: 1, step: 0 };
        info[p.key] = { done: g.level > 1, step: g.step, total: p.game === 'match' ? 4 : 10, level: g.level };
      }
    });
    // Current stop: the first place not finished yet; once all are, the one played least.
    const open = PLACES.find(p => !info[p.key].done);
    const least = [...PLACES].filter(p => p.game).sort((x, y) => info[x.key].level - info[y.key].level)[0];
    return { info, currentKey: (open || least).key };
  }, [progress, alphabet]);
  const current = PLACES.find(p => p.key === levels.currentKey);
  // Open the map where the child is (the current level), not always at the top.
  const scrollRef = useRef(null);
  const { height: screenH } = useWindowDimensions();
  const scrolledFor = useRef(null);
  // The map fades in once it sits on the current level, so it never flashes the top first.
  const fade = useRef(new Animated.Value(0)).current;
  const reveal = useCallback(() => {
    Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: true }).start();
  }, [fade]);
  useEffect(() => { const t = setTimeout(reveal, 700); return () => clearTimeout(t); }, [reveal]); // safety net
  const scrollToCurrent = useCallback((animated = true) => {
    // Centre the stop in the part of the screen above the Up next card and tab bar.
    const y = Math.max(0, current.y * scale - (screenH - 220) * 0.5);
    scrollRef.current?.scrollTo({ y, animated });
    scrolledFor.current = current.key;
  }, [current.key, current.y, scale, screenH]);
  // Coming back to the map (tab switch, after a game): show the current level again.
  useFocusEffect(useCallback(() => {
    if (!scrolledFor.current) return undefined;
    const t = setTimeout(() => scrollToCurrent(true), 150);
    return () => clearTimeout(t);
  }, [scrollToCurrent]));
  useEffect(() => {
    // Opening: jump once the map has its size. Later: glide when the current place changes.
    if (scrolledFor.current && scrolledFor.current !== current.key) {
      const t = setTimeout(() => scrollToCurrent(true), 300);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [current.key, scrollToCurrent]);
  const stopFace = (p, big) => {
    const sz = big ? 40 : 30;
    if (p.label === 'shape') return <ShapeArt name="triangle" size={sz} />;
    if (p.label === 'animal') return <AnimalFace kind="lion" size={sz + 10} />;
    if (p.label === 'castle') return <MiniCastle size={big ? 52 : 42} />;
    if (p.label === 'match') return <MatchMark size={big ? 52 : 38} />;
    if (p.label === 'odd') return <ShapeArt name="star" size={sz} />;
    if (p.label === 'listen') return <Icon name="speaker" size={big ? 44 : 30} color={big ? '#fff' : palette.skyStrong} strokeWidth={3} />;
    if (p.label === 'letter') return <Title style={big ? styles.currentTxt : styles.stopLabel}>{alphabet.nextLetter}</Title>;
    return <Title style={big ? styles.currentTxt : styles.stopLabel}>{p.label}</Title>;
  };

  const firstName = (username || 'friend').split(' ')[0];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <Animated.View style={{ flex: 1, opacity: fade }}>
      <ScrollView ref={scrollRef} onContentSizeChange={() => { if (!scrolledFor.current) { scrollToCurrent(false); requestAnimationFrame(reveal); } }} contentContainerStyle={{ paddingBottom: TAB_BAR_SPACE + 150 }} showsVerticalScrollIndicator={false}>
        <View style={{ height: MAP_H * scale }} accessibilityLabel="Learning map">
          <MapArt width={width} scale={scale} />

          {/* Header sits on the page, over the top of the map */}
          <View style={[styles.header, { paddingTop: insets.top + space.md }]}>
            <View style={styles.row}>
              <Avatar avatar={avatar} gender={gender} size={56} />
              <View>
                <Title accessibilityRole="header">{`Hi, ${firstName}!`}</Title>
                <Label style={{ color: palette.inkMuted }}>Ready to explore?</Label>
              </View>
            </View>
            <View style={[styles.row, { gap: 8 }]}>
              <View style={styles.pill} accessibilityLabel={`${streak} day streak`}>
                <Icon name="flame" size={22} color="#FF8A3D" />
                <Title style={styles.pillTxt}>{streak}</Title>
              </View>
              <View style={styles.pill} accessibilityLabel={`${stars} stickers`}>
                <StarBadge />
                <Title style={styles.pillTxt}>{stars}</Title>
              </View>
            </View>
          </View>
          {loadError ? <View style={[styles.pad, { position: 'absolute', top: insets.top + 84, left: 0, right: 0 }]}><InlineError message={loadError} onRetry={fetchUserData} /></View> : null}

          {/* Levels */}
          {PLACES.map(p => {
            const l = levels.info[p.key];
            const isCurrent = p.key === levels.currentKey;
            if (isCurrent) {
              return (
                <Pressable key={p.key} onPress={() => go(p.screen)} accessibilityRole="button"
                  accessibilityLabel={`${p.place}, you are here. ${l.step} of ${l.total} done`}
                  style={({ pressed }) => [styles.current, { left: p.x * scale - 50, top: p.y * scale - 50 }, pressed && { transform: [{ scale: 0.95 }] }]}>
                  <View style={styles.currentInner}>{stopFace(p, true)}</View>
                </Pressable>
              );
            }
            return (
              <Pressable key={p.key} onPress={() => go(p.screen)} accessibilityRole="button"
                accessibilityLabel={`${p.place}${l.done ? ', finished' : ''}`}
                style={({ pressed }) => [styles.stop, { left: p.x * scale - 28, top: p.y * scale - 28, borderColor: p.ring }, !l.done && styles.stopLater, pressed && { transform: [{ scale: 0.94 }] }]}>
                {stopFace(p, false)}
                {l.done ? <View style={styles.stopStar} pointerEvents="none"><StarBadge /></View> : null}
              </Pressable>
            );
          })}

          {/* Name tag under every stop: place + level, always centred on its stop. */}
          {PLACES.map(p => {
            const l = levels.info[p.key];
            const isCurrent = p.key === levels.currentKey;
            const tagW = 170;
            const left = Math.min(Math.max(p.x * scale - tagW / 2, 6), width - tagW - 6);
            const top = (p.y * scale) + (isCurrent ? 54 : 34);
            const badge = l.level ? `Lv ${l.level}` : l.done ? 'Done' : `${l.step}/${l.total}`;
            return (
              <View key={`sign-${p.key}`} pointerEvents="none" style={[styles.tagWrap, { left, top, width: tagW }]}>
                <View style={[styles.sign, isCurrent && styles.signCurrent]}>
                  <Label numberOfLines={1} style={styles.signTxt}>{p.place}</Label>
                  <View style={[styles.lvChip, { backgroundColor: p.ring + '33' }]}>
                    <Label style={styles.lvTxt}>{badge}</Label>
                  </View>
                </View>
              </View>
            );
          })}

          {/* Kiddu waits next to the current level */}
          <View pointerEvents="none" style={{ position: 'absolute', left: ((current.kiddu ? current.kiddu === 'left' : current.x > 195) ? current.x - 150 : current.x + 46) * scale, top: (current.y - 70) * scale }}>
            <Kiddu pose="wave" size={96 * scale} accessibilityLabel="" />
          </View>
        </View>

        <View style={styles.pad}>
          <KidSafeBanner placement="home" />
        </View>
      </ScrollView>
      </Animated.View>

      {/* Up next */}
      {/* Sits 14px above the floating tab bar (same maths as KZTabBar), as in the design. */}
      <View style={[styles.upNext, { bottom: tabBarBottom(insets.bottom) + 84 + 14 }]}>
        <KZCard style={styles.upNextCard}>
          <View style={[styles.letterBox, { backgroundColor: current.dot + '33' }]}>{stopFace(current, false)}</View>
          <View style={styles.flex}>
            <Label style={{ color: palette.inkMuted }} numberOfLines={1}>{levels.info[current.key].level ? `Up next · Level ${levels.info[current.key].level}` : 'Up next'}</Label>
            <Title numberOfLines={1}>{current.key === 'letters' ? `Letter ${alphabet.nextLetter}` : current.place}</Title>
          </View>
          <KZButton small title="Play" icon="play" onPress={() => go(current.screen)} />
        </KZCard>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  header: { position: 'absolute', left: 0, right: 0, top: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: space.xl, zIndex: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 40, paddingLeft: 8, paddingRight: 14, borderRadius: radius.pill, backgroundColor: palette.card, borderWidth: 1, borderColor: '#EFE6D8', ...shadow.soft },
  pillTxt: { fontSize: 16, lineHeight: 20 },
  pad: { paddingHorizontal: space.xl },
  tagWrap: { position: 'absolute', alignItems: 'center', zIndex: 3 },
  sign: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: palette.card, borderRadius: 14, paddingLeft: 12, paddingRight: 5, paddingVertical: 4, borderWidth: 1, borderColor: palette.lineSoft, ...shadow.soft },
  signCurrent: { borderColor: palette.skyStrong, borderWidth: 2 },
  signTxt: { fontSize: 13, lineHeight: 18, maxWidth: 110 },
  lvChip: { borderRadius: 10, paddingHorizontal: 7, paddingVertical: 1 },
  lvTxt: { fontSize: 11, lineHeight: 16, color: palette.ink },
  dot: { width: 10, height: 10, borderRadius: 5 },
  lock: { position: 'absolute', width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.85)', borderWidth: 1.5, borderColor: palette.line, alignItems: 'center', justifyContent: 'center' },
  stop: { position: 'absolute', width: 56, height: 56, borderRadius: 28, borderWidth: 3, backgroundColor: palette.card, alignItems: 'center', justifyContent: 'center', ...shadow.soft },
  stopLabel: { fontFamily: 'Baloo2-ExtraBold', fontSize: 20, lineHeight: 26 },
  stopLater: { opacity: 0.85, borderStyle: 'dashed' },
  stopStar: { position: 'absolute', top: -10, right: -10 },
  current: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(77,166,255,0.22)', alignItems: 'center', justifyContent: 'center' },
  currentInner: { width: 80, height: 80, borderRadius: 40, backgroundColor: palette.skyStrong, alignItems: 'center', justifyContent: 'center', ...shadow.button },
  currentTxt: { fontFamily: 'Baloo2-ExtraBold', fontSize: 34, lineHeight: 42, color: '#fff' },
  upNext: { position: 'absolute', left: 16, right: 16 },
  upNextCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, paddingLeft: 16 },
  letterBox: { width: 56, height: 56, borderRadius: 18, backgroundColor: palette.skySoft, alignItems: 'center', justifyContent: 'center' },
  letterTxt: { fontFamily: 'Baloo2-ExtraBold', fontSize: 30, lineHeight: 38 },
  flex: { flex: 1 },
});

export default HomeScreen;





