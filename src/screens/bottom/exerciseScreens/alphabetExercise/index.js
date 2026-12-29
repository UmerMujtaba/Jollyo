import { useNavigation } from '@react-navigation/native';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { lessonsFrom } from '../../../../redux/slices/alphabetsExerciseSlice';
import { soundAssets } from '../../../../constants';
import { BodyLg, GoldStar, H1, HeroDecor, Icon, IconButton, Kiddu, Label, ProgressBar } from '../../../../components/kz';
import { useSound } from '../../../../hooks';
import { fontFamily, palette, radius, space } from '../../../../theme';

// A–Z lesson grid: finished letters get a star, the next letter is highlighted.
const AlphabetsExercise = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const playSound = useSound(soundAssets.click);
  const spoken = useSelector(s => s.alphabetsExerciseReducer?.spoken);
  const lessons = useMemo(() => lessonsFrom(spoken), [spoken]);
  const isDone = l => l.progress >= l.exercises.length; // every word said, not just seen
  const done = lessons.filter(isDone).length;
  const currentIndex = lessons.findIndex(l => !isDone(l));
  const cols = width >= 600 ? 6 : 4;
  const tile = (Math.min(width, 720) - space.xl * 2 - 14 * (cols - 1)) / cols;

  const open = (lesson, index) => {
    if (playSound) playSound();
    navigation.navigate(lesson.screen, { letterData: lesson, index });
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + space.xxxl }} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { paddingTop: insets.top + space.sm }]}>
          <HeroDecor width={width} accent={palette.sky} />
          <View style={styles.topRow}>
            <IconButton icon="back" onPress={() => navigation.goBack()} accessibilityLabel="Go back" />
          </View>
          <View style={styles.heroRow}>
            <View style={styles.flex}>
              <H1 accessibilityRole="header">Alphabets</H1>
              <BodyLg>{`${done} of ${lessons.length} letters done`}</BodyLg>
            </View>
            <View style={{ marginTop: -30, marginRight: -10, marginBottom: -20 }}><Kiddu pose="wave" size={120} accessibilityLabel="" /></View>
          </View>
          <View style={styles.progressRow}>
            <ProgressBar value={lessons.length ? done / lessons.length : 0} color={palette.sky} height={14} accessibilityLabel="Alphabet progress" />
            <GoldStar size={30} />
            <Label>{done}</Label>
          </View>
        </View>
        <View style={styles.grid}>
          {lessons.map((lesson, i) => {
            const finished = isDone(lesson);
            const current = i === currentIndex;
            const locked = !finished && !current;
            return (
              <Pressable
                key={lesson.letter || i}
                // Locked letters take you to the letter you're on.
                onPress={() => (locked && currentIndex >= 0 ? open(lessons[currentIndex], currentIndex) : open(lesson, i))}
                accessibilityRole="button"
                accessibilityLabel={`Letter ${lesson.letter}${finished ? ', done' : current ? ', play next' : ', locked'}`}
                style={({ pressed }) => [
                  styles.tile,
                  { width: tile, height: tile },
                  finished && styles.done,
                  current && styles.current,
                  locked && styles.locked,
                  pressed && { transform: [{ scale: 0.95 }] },
                ]}>
                <H1 style={[styles.letter, locked && { color: '#A9A3C2', fontSize: 30 }]}>{lesson.letter}</H1>
                {finished ? <View style={styles.star}><GoldStar size={28} /></View> : null}
                {locked ? <View style={styles.lock}><Icon name="lock" size={14} color="#A9A3C2" strokeWidth={3} /></View> : null}
                {current ? <View style={styles.play}><Label style={{ color: palette.white, fontSize: 12 }}>Play</Label></View> : null}
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  flex: { flex: 1 },
  hero: { backgroundColor: palette.skySoft, borderBottomLeftRadius: 44, borderBottomRightRadius: 44, paddingHorizontal: space.xl, paddingBottom: 26, overflow: 'hidden' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between' },
  heroRow: { flexDirection: 'row', alignItems: 'center', marginTop: space.sm },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 16, columnGap: 14, paddingHorizontal: space.xl, paddingTop: 26, alignSelf: 'center', maxWidth: 720 },
  tile: { borderRadius: 22, backgroundColor: palette.card, alignItems: 'center', justifyContent: 'center', shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, elevation: 3 },
  done: { backgroundColor: palette.sky },
  current: { borderWidth: 4, borderColor: palette.skyStrong, backgroundColor: palette.card },
  locked: { backgroundColor: palette.sunken, elevation: 0, shadowOpacity: 0 },
  lock: { position: 'absolute', bottom: 6, right: 6 },
  letter: { fontFamily: fontFamily.display, fontSize: 32, lineHeight: 40 },
  star: { position: 'absolute', top: -8, right: -8 },
  play: { position: 'absolute', bottom: -12, backgroundColor: palette.skyStrong, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 2 },
});

export default AlphabetsExercise;
