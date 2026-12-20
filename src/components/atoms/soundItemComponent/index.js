import React from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Icon, Label, SubjectArt, Title } from '../../kz';
import { palette, radius, shadow } from '../../../theme';

const TINT = {
  Alphabets: palette.skySoft, Numbers: palette.sunSoft, Shapes: palette.coralSoft, Animals: palette.mintSoft,
  Vehicles: palette.skySoft, Colors: palette.sunSoft, Poems: palette.purpleSoft,
};

// Speak hub card (design .tile): tinted, two soft white blobs, speaker badge, art, label.
// `wide` = the full-width Poems & Songs row.
export const SoundItemComponent = ({ title, onPress, wide = false }) => {
  const { width } = useWindowDimensions();
  const full = Math.min(width, 720) - 24 * 2;
  const w = wide ? full : (full - 16) / 2;
  const label = title === 'Poems' ? 'Poems & Songs' : title;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}. Tap to listen`}
      style={({ pressed }) => [styles.card, wide ? styles.wide : styles.tall, { width: w, backgroundColor: TINT[title] || palette.skySoft }, pressed && { transform: [{ scale: 0.97 }] }]}>
      <View style={styles.blobA} /><View style={styles.blobB} />
      {wide ? (
        <>
          <View style={{ flex: 1 }}>
            <Title>{label}</Title>
            <Label>Sing along with Kiddu</Label>
          </View>
          <View style={[styles.badge, { position: 'relative', top: 0, right: 0, marginRight: 20 }]}><Icon name="speaker" size={20} /></View>
          <SubjectArt subject={title} size={64} />
        </>
      ) : (
        <>
          <View style={styles.badge}><Icon name="speaker" size={20} /></View>
          <View style={styles.img}><SubjectArt subject={title} size={76} /></View>
          <Title>{label}</Title>
        </>
      )}
    </Pressable>
  );
};
const styles = StyleSheet.create({
  card: { borderRadius: radius.lg || 28, overflow: 'hidden', marginBottom: 16, ...shadow.soft },
  tall: { height: 150, paddingVertical: 14, paddingHorizontal: 16, justifyContent: 'space-between' },
  wide: { height: 104, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center' },
  blobA: { position: 'absolute', width: 170, height: 170, borderRadius: 85, backgroundColor: 'rgba(255,255,255,0.55)', right: -60, top: -70 },
  blobB: { position: 'absolute', width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.4)', left: -30, bottom: -40 },
  img: { height: 88, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: 12, right: 12, zIndex: 2, width: 36, height: 36, borderRadius: 18, backgroundColor: palette.card, alignItems: 'center', justifyContent: 'center' },
});
