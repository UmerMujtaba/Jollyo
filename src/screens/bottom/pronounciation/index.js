import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyLg, H1, HeroDecor, Kiddu, Label } from '../../../components/kz';
import { SoundItemListContainer } from '../../../components/molecules';
import { palette, space } from '../../../theme';

// Speak hub: mint header with Kiddu, then the 2-column category grid.
const Pronunciation = () => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  return (
    <View style={styles.root}>
      <View style={[styles.hero, { paddingTop: insets.top + space.lg }]}>
        <HeroDecor width={width} height={230} accent={palette.mint} />
        <View style={styles.flex}>
          <H1 accessibilityRole="header">Let's Speak!</H1>
          <BodyLg>Tap a card. Listen. Say it!</BodyLg>
        </View>
        <View>
          <Kiddu pose="cheer" size={120} accessibilityLabel="" />
          <View style={styles.bubble}><Label>Hello!</Label></View>
        </View>
      </View>
      <View style={styles.flex}>
        <SoundItemListContainer />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  flex: { flex: 1 },
  hero: { overflow: 'hidden', minHeight: 200, flexDirection: 'row', alignItems: 'center', backgroundColor: palette.mintSoft, borderBottomLeftRadius: 44, borderBottomRightRadius: 44, paddingHorizontal: space.xl, paddingBottom: space.lg },
  bubble: { position: 'absolute', left: -30, bottom: 4, elevation: 3, shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, backgroundColor: palette.card, borderRadius: 16, borderTopRightRadius: 4, paddingHorizontal: 12, paddingVertical: 6 },
});
export default Pronunciation;
