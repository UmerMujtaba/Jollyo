import { useNavigation } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { BodyLg, H1, Icon, Kiddu, KZButton, KZCard, Label, StickerArt, TAB_BAR_SPACE, Title } from '../../../components/kz';
import { TrophyArt } from '../../../components/kz/Illustrations';
import { REWARD_KEYS, STICKER_SETS, TOTAL_STICKERS } from '../../../games/stickers';
import { ScreenNames } from '../../../constants/strings';
import { fetchRewards } from '../../../helper';
import { palette, space } from '../../../theme';

const SECTIONS = REWARD_KEYS.map(key => ({ key, title: STICKER_SETS[key].title, items: STICKER_SETS[key].items }));
const ROT = ['-6deg', '4deg', '-3deg', '6deg', '-4deg'];

const RewardsScreen = () => {
  const rewards = useSelector(state => state.rewardsReducer);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const uid = auth().currentUser?.uid;

  useEffect(() => {
    if (uid) dispatch(fetchRewards(uid));
  }, [uid, dispatch]);

  const ownedKeys = new Set(SECTIONS.flatMap(s => (rewards[s.key] || []).map(x => x.key)));
  const total = ownedKeys.size;

  if (total === 0) {
    // Empty sticker book (design: Rewards, empty).
    return (
      <View style={[styles.root, { paddingTop: insets.top + space.lg, paddingBottom: TAB_BAR_SPACE }]}>
        <H1 accessibilityRole="header" style={{ paddingHorizontal: 24 }}>My Stickers</H1>
        <ScrollView contentContainerStyle={styles.emptyWrap} showsVerticalScrollIndicator={false}>
          <View style={styles.book} accessibilityLabel="Empty sticker book">
            <View style={styles.bookBack} />
            <View style={styles.bookPage}>
              {[0, 1, 2, 3, 4, 5].map(i => <View key={i} style={styles.slot} />)}
            </View>
            <View style={styles.bookKiddu} pointerEvents="none"><Kiddu pose="wave" size={150} accessibilityLabel="" /></View>
          </View>
          <H1 style={{ marginTop: 20, textAlign: 'center' }}>No stickers yet!</H1>
          <BodyLg style={{ textAlign: 'center' }}>Play games to collect stickers!</BodyLg>
          <View style={{ alignSelf: 'stretch', marginTop: 18 }}>
            <KZButton variant="sun" icon="games" title="Let's play" onPress={() => navigation.navigate(ScreenNames.homeNavigator)} />
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={{ paddingBottom: TAB_BAR_SPACE + space.xl }} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { paddingTop: insets.top + space.lg }]}>
          <View style={styles.heroRow}>
            <View style={styles.flex}>
              <H1 accessibilityRole="header">My Stickers</H1>
              <BodyLg>Keep playing to fill your book!</BodyLg>
            </View>
            <View style={styles.trophy}><TrophyArt size={84} /></View>
          </View>
          <KZCard style={styles.total}>
            <H1>{total}</H1>
            <Label style={{ color: palette.inkMuted }}>{`stickers collected of ${TOTAL_STICKERS}`}</Label>
          </KZCard>
        </View>
        <View style={{ gap: space.lg, paddingTop: space.xl }}>
          {SECTIONS.map(s => {
            const got = s.items.filter(it => ownedKeys.has(it.key)).length;
            return (
              <KZCard key={s.key} style={styles.section}>
                <View style={styles.sectionHead}>
                  <Title>{s.title}</Title>
                  <Label style={{ color: palette.inkMuted }}>{`${got} / ${s.items.length}`}</Label>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
                  {s.items.map((it, index) => {
                    const have = ownedKeys.has(it.key);
                    return have ? (
                      <View key={it.key} style={styles.stickerWrap} accessible accessibilityLabel={`${it.name} sticker`}>
                        <View style={{ transform: [{ rotate: ROT[index % ROT.length] }] }}><StickerArt stickerKey={it.key} size={84} /></View>
                      </View>
                    ) : (
                      <View key={it.key} style={styles.stickerWrap} accessible accessibilityLabel="Locked sticker">
                        <View style={[styles.sticker, styles.locked]}>
                          <View style={{ opacity: 0.35 }}><StickerArt stickerKey={it.key} size={60} border={false} locked /></View>
                        </View>
                        <View style={styles.lock}><Icon name="lock" size={14} color={palette.inkMuted} /></View>
                      </View>
                    );
                  })}
                </ScrollView>
              </KZCard>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyWrap: { alignItems: 'center', gap: 12, paddingHorizontal: 32, paddingTop: 30, paddingBottom: 24 },
  book: { width: 290, height: 260 },
  bookBack: { position: 'absolute', left: 30, top: 40, width: 230, height: 190, borderRadius: 28, backgroundColor: palette.sun, transform: [{ rotate: '-4deg' }], elevation: 3, shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 } },
  bookPage: { position: 'absolute', left: 42, top: 52, width: 206, height: 166, borderRadius: 22, backgroundColor: '#fff', transform: [{ rotate: '-4deg' }], flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignContent: 'space-between', padding: 16 },
  slot: { width: 52, height: 52, borderRadius: 26, borderWidth: 3, borderStyle: 'dashed', borderColor: palette.line },
  bookKiddu: { position: 'absolute', right: -20, bottom: -30 },
  root: { flex: 1, backgroundColor: palette.page },
  flex: { flex: 1 },
  hero: { backgroundColor: palette.sunSoft, borderBottomLeftRadius: 44, borderBottomRightRadius: 44, paddingHorizontal: space.xl, paddingBottom: space.xl },
  heroRow: { flexDirection: 'row', alignItems: 'center' },
  trophy: { width: 92, height: 92, alignItems: 'center', justifyContent: 'center' },
  total: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.lg, marginTop: space.lg },
  section: { marginHorizontal: space.xl, paddingVertical: space.lg },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: space.lg },
  row: { flexDirection: 'row', gap: 14, paddingHorizontal: space.lg, paddingTop: space.md },
  stickerWrap: { alignItems: 'center', justifyContent: 'center', width: 88, height: 90 },
  sticker: { width: 84, height: 84, borderRadius: 42, borderWidth: 5, borderColor: palette.white, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  locked: { backgroundColor: palette.card, borderWidth: 3, borderStyle: 'dashed', borderColor: palette.line },
  lock: { position: 'absolute', right: 6, bottom: 2, width: 26, height: 26, borderRadius: 13, backgroundColor: palette.card, borderWidth: 2, borderColor: palette.line, alignItems: 'center', justifyContent: 'center' },
});

export default RewardsScreen;
