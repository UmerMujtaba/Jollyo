import React from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Icon, SubjectArt, Title } from '../../kz';
import { palette } from '../../../theme';

// Interest card (design .tile): tinted, art top-left, label bottom-left,
// empty circle when off, sky outline + check when picked.
const TINT = { Alphabets: palette.skySoft, Numbers: palette.sunSoft, Maths: palette.purpleSoft, Shapes: palette.coralSoft, Animals: palette.mintSoft, Games: palette.skySoft };
export const InterestsTouchableComponent = ({ title, onPress, isSelected }) => {
  const { width } = useWindowDimensions();
  const w = Math.floor((Math.min(width, 720) - 48 - 18) / 2);
  return (
    <Pressable
      onPress={onPress}
      hitSlop={4}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: !!isSelected }}
      accessibilityLabel={title}
      style={({ pressed }) => [styles.ring, { width: w }, isSelected && styles.ringOn, pressed && { transform: [{ scale: 0.97 }] }]}>
      <View style={[styles.card, { backgroundColor: TINT[title] || palette.card }, !isSelected && { opacity: 0.92 }]}>
        <View style={styles.blobA} /><View style={styles.blobB} />
        <View style={[styles.badge, isSelected ? styles.badgeOn : styles.badgeOff]}>
          {isSelected ? <Icon name="check" size={18} color={palette.white} strokeWidth={3.5} /> : null}
        </View>
        <View style={styles.art}>
          {title === 'Games' ? (
            <View style={styles.gamesBox}><Icon name="games" size={36} /></View>
          ) : title === 'Maths' ? (
            <Title style={{ fontSize: 42, lineHeight: 50, fontFamily: 'Baloo2-ExtraBold' }}>+ =</Title>
          ) : (
            <SubjectArt subject={title} size={66} />
          )}
        </View>
        <Title>{title}</Title>
      </View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  ring: { borderRadius: 34, padding: 3, borderWidth: 4, borderColor: 'transparent', margin: -7 },
  ringOn: { borderColor: palette.skyStrong },
  card: { height: 150, borderRadius: 28, padding: 16, justifyContent: 'space-between', overflow: 'hidden', elevation: 2, shadowColor: palette.ink, shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 8 } },
  blobA: { position: 'absolute', width: 170, height: 170, borderRadius: 85, backgroundColor: 'rgba(255,255,255,0.55)', right: -60, top: -70 },
  blobB: { position: 'absolute', width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.4)', left: -30, bottom: -40 },
  badge: { position: 'absolute', top: 10, right: 10, width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 3, zIndex: 2 },
  badgeOn: { backgroundColor: palette.skyStrong, borderColor: '#fff' },
  badgeOff: { backgroundColor: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.9)' },
  art: { height: 76, justifyContent: 'center', alignItems: 'flex-start' },
  gamesBox: { width: 62, height: 62, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});
