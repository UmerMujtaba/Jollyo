import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { images } from '../../../assets/images';
import { useNetworkImageHandler } from '../../../hooks';
import { Icon, Label, SongPic, Title, hasSongPic } from '../../kz';
import { palette, radius, shadow, space } from '../../../theme';

// Poem row: thumbnail, title + duration, big round play button.
export const PoemTileComponent = ({ imageSource, name, duration, onPress }) => {
  const { imageError, setImageError, isConnected } = useNetworkImageHandler();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Play ${name}`}
      style={({ pressed }) => [styles.row, pressed && { transform: [{ scale: 0.98 }] }]}>
      {hasSongPic(name) ? (
        <View style={styles.thumb}><SongPic name={name} size={68} /></View>
      ) : (
        <FastImage
          defaultSource={images.defaultImg}
          source={imageError || !isConnected ? images.defaultImg : { uri: imageSource }}
          style={styles.thumb}
          resizeMode={FastImage.resizeMode.cover}
          onError={() => setImageError(true)}
        />
      )}
      <View style={styles.text}>
        <Title numberOfLines={2} style={{ fontSize: 18, lineHeight: 23 }}>{name}</Title>
        {duration ? <Label style={{ color: palette.inkMuted }}>{duration}</Label> : null}
      </View>
      <View style={styles.play}><Icon name="play" size={24} /></View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12, marginHorizontal: space.xl, marginBottom: space.md, backgroundColor: palette.card, borderRadius: radius.lg, borderWidth: 1, borderColor: palette.lineSoft, ...shadow.soft },
  thumb: { width: 68, height: 68, borderRadius: 20, overflow: 'hidden', backgroundColor: palette.purpleSoft },
  text: { flex: 1 },
  play: { width: 56, height: 56, borderRadius: 28, backgroundColor: palette.purpleSoft, alignItems: 'center', justifyContent: 'center' },
});
