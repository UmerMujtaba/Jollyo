import Slider from '@react-native-community/slider';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { G, Path } from 'react-native-svg';
import { images } from '../../../../assets/images';
import { BodyLg, H1, Icon, IconButton, Label, SongPic, Title, hasSongPic } from '../../../../components/kz';
import { useMusicPlayer } from '../../../../contextAPI/musicPlayerContext';
import { poemsDataList } from '../../../../utils/poemsData';
import { palette } from '../../../../theme';

const formatTime = seconds => {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const STAR = 'M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9z';
const NOTE = 'M9 18V5l11-2v13a3 3 0 1 1-2-2.8V6.5L11 7.8V18a3 3 0 1 1-2-2.8z';

// "Now playing" (design: Poem player): lilac gradient, floating stars and notes,
// big artwork, title, purple progress, prev / play-pause / next.
const PoemMusicScreen = ({ route }) => {
  const { data } = route.params;
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { isPlaying, currentTime, duration, loadSound, stopSound, togglePlayPause, onSeek } = useMusicPlayer();
  const stopRef = useRef(stopSound);
  stopRef.current = stopSound;

  const currentIndex = Math.max(0, poemsDataList.findIndex(p => p.id === data.id));
  const art = Math.min(300, width - 64);

  // Load once per song; stop when leaving. (Depending on context objects here
  // restarted the song on every progress tick.)
  useEffect(() => {
    loadSound(data.music);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.music]);
  useEffect(() => () => { stopRef.current && stopRef.current(); }, []);

  const go = step => {
    const next = poemsDataList[(currentIndex + step + poemsDataList.length) % poemsDataList.length];
    navigation.setParams({ data: next });
  };

  return (
    <LinearGradient colors={['#DCD2FD', '#EEE9FE', palette.page]} locations={[0, 0.45, 1]} style={styles.root}>
      <Svg width={width} height={height} viewBox={`0 0 390 844`} style={StyleSheet.absoluteFill} pointerEvents="none">
        <G transform="translate(34 150) scale(1.2)" opacity={0.7}><Path d={STAR} fill={palette.sun} /></G>
        <G transform="translate(332 190) rotate(15)" opacity={0.7}><Path d={STAR} fill={palette.sun} /></G>
        <G transform="translate(340 480) scale(1.4) rotate(-10)" opacity={0.7}><Path d={NOTE} fill="#fff" /></G>
        <G transform="translate(20 440) scale(1.2) rotate(10)" opacity={0.7}><Path d={NOTE} fill="#fff" /></G>
        <G transform="translate(300 110) scale(0.8)" opacity={0.7}><Path d={STAR} fill="#fff" /></G>
      </Svg>
      <View style={[styles.top, { paddingTop: insets.top + 8 }]}>
        <IconButton icon="back" onPress={() => navigation.goBack()} accessibilityLabel="Go back" />
        <Title style={{ flex: 1, fontSize: 20 }} accessibilityRole="header">Now playing</Title>
      </View>
      <View style={styles.body}>
        <View style={[styles.art, { width: art, height: art }]}>
          {hasSongPic(data.name) ? <SongPic name={data.name} size={art} /> : (
            <FastImage source={{ uri: data.image }} defaultSource={images.defaultImg} resizeMode={FastImage.resizeMode.cover} style={StyleSheet.absoluteFill} />
          )}
        </View>
        <View style={{ alignItems: 'center' }}>
          <H1 style={{ textAlign: 'center' }} numberOfLines={2}>{data.name}</H1>
          <BodyLg>Nursery song</BodyLg>
        </View>
        <View style={{ alignSelf: 'stretch' }}>
          <Slider
            value={currentTime}
            minimumValue={0}
            maximumValue={Math.max(duration, 1)}
            onSlidingComplete={onSeek}
            minimumTrackTintColor={palette.purpleStrong}
            maximumTrackTintColor={palette.white}
            thumbTintColor={palette.purpleStrong}
            style={{ height: 30 }}
            accessibilityLabel="Song position"
          />
          <View style={styles.times}>
            <Label>{formatTime(currentTime)}</Label>
            <Label>{duration ? formatTime(duration) : data.duration?.replace(/^0/, '') || '0:00'}</Label>
          </View>
        </View>
        <View style={styles.controls}>
          <Pressable onPress={() => go(-1)} style={styles.side} accessibilityRole="button" accessibilityLabel="Previous song">
            <Icon name="skipBack" size={28} />
          </Pressable>
          <Pressable onPress={togglePlayPause} style={styles.play} accessibilityRole="button" accessibilityLabel={isPlaying ? 'Pause' : 'Play'}>
            <Icon name={isPlaying ? 'pause' : 'play'} size={44} strokeWidth={3.2} />
          </Pressable>
          <Pressable onPress={() => go(1)} style={styles.side} accessibilityRole="button" accessibilityLabel="Next song">
            <Icon name="skipNext" size={28} />
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
};

const shadow = { shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, elevation: 3 };
const styles = StyleSheet.create({
  root: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingBottom: 8 },
  body: { flex: 1, alignItems: 'center', gap: 22, paddingHorizontal: 32, paddingTop: 18 },
  art: { borderRadius: 40, overflow: 'hidden', backgroundColor: '#3B2F7A', borderBottomWidth: 8, borderBottomColor: '#2A2160', shadowColor: palette.ink, shadowOpacity: 0.25, shadowRadius: 20, shadowOffset: { width: 0, height: 24 }, elevation: 8 },
  times: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 26 },
  side: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#fff', borderWidth: 1, borderColor: '#EFE6D8', alignItems: 'center', justifyContent: 'center', ...shadow },
  play: { width: 128, height: 128, borderRadius: 64, backgroundColor: palette.purple, borderWidth: 12, borderColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' },
});
export default PoemMusicScreen;
