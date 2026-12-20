import React from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import FastImage from 'react-native-fast-image';
import { images } from '../../assets/images';
import { palette, radius, shadow, space } from '../../theme';
import { Icon } from './Icon';
import { Title } from './KZText';

/**
 * Pronunciation card from the design: tinted picture box, word + speaker icon.
 * While its sound plays it pops (mint border, scale, sound bars, speech bubble).
 * Pass `uri` for a picture or `swatch` for a colour.
 */
export const WordCard = ({ label, uri, swatch, art, playing, onPress, tint = palette.mintSoft, offline }) => {
  const { width } = useWindowDimensions();
  const w = (Math.min(width, 720) - space.xl * 2 - space.lg) / 2;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}. Tap to hear it`}
      accessibilityState={{ busy: !!playing }}
      style={({ pressed }) => [styles.card, { width: w }, playing && styles.playing, pressed && !playing && { transform: [{ scale: 0.97 }] }]}>
      {playing ? <View style={styles.bubble}><Text style={styles.bubbleText}>{`"${label}!"`}</Text></View> : null}
      <View style={[styles.pic, { backgroundColor: swatch ? palette.page : tint, height: w * 0.72 }]}>
        {art ? (
          art
        ) : swatch ? (
          <View style={[styles.swatch, { backgroundColor: swatch, width: w * 0.55, height: w * 0.55, borderRadius: w * 0.275, borderBottomWidth: 10, borderBottomColor: 'rgba(0,0,0,0.14)', ...(String(swatch).toUpperCase() === '#FFFFFF' ? { borderWidth: 2, borderColor: palette.line } : null) }]}>
            <View style={styles.shine} />
          </View>
        ) : (
          <FastImage
            defaultSource={images.defaultImg}
            source={offline || !uri ? images.defaultImg : { uri }}
            resizeMode={FastImage.resizeMode.contain}
            style={styles.img}
          />
        )}
      </View>
      <View style={styles.row}>
        <Title numberOfLines={1} adjustsFontSizeToFit style={styles.label}>{label}</Title>
        {playing ? (
          <View style={styles.wave}>{[10, 20, 14, 24, 12].map((h, i) => <View key={i} style={[styles.bar, { height: h }]} />)}</View>
        ) : (
          <Icon name="speaker" size={20} color={palette.inkMuted} />
        )}
      </View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  card: { backgroundColor: palette.card, borderRadius: radius.lg, borderWidth: 1, borderColor: palette.lineSoft, padding: space.md, marginBottom: space.xl, ...shadow.soft },
  playing: { borderWidth: 4, borderColor: palette.mint, transform: [{ scale: 1.04 }], zIndex: 2 },
  pic: { borderRadius: 20, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  img: { width: '85%', height: '85%' },
  swatch: { overflow: 'hidden' },
  shine: { position: 'absolute', left: '18%', top: '14%', width: '32%', height: '14%', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.5)', transform: [{ rotate: '-25deg' }] },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: space.sm },
  label: { flexShrink: 1 },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 3, height: 24 },
  bar: { width: 5, borderRadius: 3, backgroundColor: palette.mintStrong },
  bubble: { position: 'absolute', top: -22, alignSelf: 'center', backgroundColor: palette.ink, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 5, zIndex: 3 },
  bubbleText: { color: palette.white, fontFamily: 'Nunito-ExtraBold', fontSize: 15 },
});
export default WordCard;
