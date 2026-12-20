import { palette } from '../../../../theme';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  FlatList,
  ImageBackground,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { images } from '../../../../assets/images';
import { PoemTileComponent } from '../../../../components/atoms';

import { ScreenNames } from '../../../../constants/strings';
import { useLoaderProvider } from '../../../../contextAPI';
import { useMusicPlayer } from '../../../../contextAPI/musicPlayerContext';
import { poemsDataList } from '../../../../utils/poemsData';
import { styles } from './styles';
import { Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyLg, H1, H2, Icon, IconButton, Label, TAB_BAR_SPACE, Title, SongPic, hasSongPic } from '../../../../components/kz';

const PoemsScreen = ({ route }) => {
  const { setLoader } = useLoaderProvider();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [clickedItem, setClickedItem] = useState(null);
  const [rotation] = useState(new Animated.Value(0));
  const { loadSound, isPlaying, setIsPlaying, sound, stopSound } =
    useMusicPlayer();
  console.log('🚀 ~ PoemsScreen ~ isPlaying:', isPlaying);
  useEffect(() => {
    setLoader(false);
    setTimeout(() => {
      setLoader(false);
    }, 1000);
    return () => setLoader(false);
  }, [setLoader]);

  useEffect(() => {
    if (isPlaying) {
      Animated.loop(
        Animated.timing(rotation, {
          toValue: 360,
          duration: 4000,
          useNativeDriver: true,
        }),
      ).start();
    } else {
      rotation.stopAnimation();
      rotation.setValue(0);
    }
  }, [isPlaying, rotation]);

  const playItem = item => {
    if (sound && isPlaying) {
      sound.stop();
      setIsPlaying(false);
    }
    setClickedItem(item);
    loadSound(item.music);
    setIsPlaying(true);
    setTimeout(() => navigation.navigate(item.screen, { data: item }), 100);
  };

  const renderItem = ({ item }) => {
    // console.log('🚀 ~ renderItem ~ item:', item);
    const { duration, name, image, screen, music } = item;
    const data = item;
    // console.log('🚀 ~ renderItem ~ data:', data);

    return (
      <PoemTileComponent
        duration={duration}
        name={name}
        imageSource={image}
        onPress={() => playItem(item)}
      />
    );
  };

  const filteredPoems = poemsDataList.filter(item => {
    return item.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  useEffect(() => {
    if (isPlaying) {
      Animated.loop(
        Animated.timing(rotation, {
          toValue: 360,
          duration: 4000,
          useNativeDriver: true,
        }),
      ).start();
    } else {
      rotation.stopAnimation();
      rotation.setValue(0);
    }
  }, [isPlaying, rotation]);

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  const handleCdPress = () => {
    if (clickedItem) {
      navigation.navigate(ScreenNames.poemMusicScreen, { data: clickedItem });
    }
  };
  const handleNavigateBack = () => {
    if (isPlaying) {
      // Stop the sound when navigating back from PoemsScreen
      setIsPlaying(false);
      sound.stop();
    }
    navigation.goBack();
  };
  const featured = poemsDataList[0];
  return (
    <View style={[styles.container, { backgroundColor: palette.page, paddingTop: 0 }]}>
      <FlatList
        data={filteredPoems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: TAB_BAR_SPACE + 24 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={{ paddingTop: insets.top + 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 24 }}>
              <IconButton icon="back" onPress={handleNavigateBack} accessibilityLabel="Go back" />
              <H1 accessibilityRole="header" style={{ flex: 1 }}>{'Poems & Songs'}</H1>
            </View>
            <BodyLg style={{ paddingHorizontal: 24, marginTop: 4 }}>Sing along with Kiddu!</BodyLg>
            <View style={[styles.roundedContainer2, { alignSelf: 'center', marginTop: 16 }]}>
              <Icon name="search" size={22} color={palette.inkMuted} />
              <TextInput
                style={styles.textInput}
                placeholderTextColor={palette.inkMuted}
                placeholder="Search songs"
                accessibilityLabel="Search songs"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            {featured && !searchQuery ? (
              <Pressable onPress={() => playItem(featured)} accessibilityRole="button" accessibilityLabel={`Play ${featured.name}`}
                style={{ marginHorizontal: 24, marginTop: 20, minHeight: 190, borderRadius: 28, backgroundColor: palette.purple, padding: 20, overflow: 'hidden' }}>
                <View style={{ alignSelf: 'flex-start', backgroundColor: palette.white, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
                  <Label style={{ fontSize: 13 }}>Most loved</Label>
                </View>
                <H2 style={{ marginTop: 10, maxWidth: '58%' }}>{featured.name}</H2>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: palette.white, borderRadius: 999, paddingHorizontal: 16, height: 44 }}>
                    <Icon name="play" size={20} />
                    <Label>Play</Label>
                  </View>
                  {featured.duration ? <Label>{featured.duration}</Label> : null}
                </View>
                <View style={{ position: 'absolute', right: 16, top: 30, width: 120, height: 120, borderRadius: 30, overflow: 'hidden', transform: [{ rotate: '6deg' }] }}>
                  {hasSongPic(featured.name) ? <SongPic name={featured.name} size={120} /> : (
                    <FastImage source={{ uri: featured.image }} defaultSource={images.defaultImg} resizeMode={FastImage.resizeMode.cover} style={{ width: 120, height: 120 }} />
                  )}
                </View>
              </Pressable>
            ) : null}
            <Title style={{ paddingHorizontal: 24, marginTop: 24, marginBottom: 12 }}>All songs</Title>
          </View>
        }
      />
      {isPlaying ? (
        <TouchableOpacity style={styles.absoluteView} onPress={handleCdPress} accessibilityLabel="Open player">
          <Animated.View style={[styles.animatedContainer, { transform: [{ rotate: rotateInterpolate }] }]}>
            {hasSongPic(clickedItem?.name) ? (
              <View style={[styles.imgStyle, { overflow: 'hidden' }]}><SongPic name={clickedItem?.name} size={200} /></View>
            ) : (
              <FastImage source={{ uri: clickedItem?.image }} resizeMode={FastImage.resizeMode.cover} style={styles.imgStyle} defaultSource={images.defaultImg} />
            )}
          </Animated.View>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default PoemsScreen;
