
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  View
} from 'react-native';
import FastImage from 'react-native-fast-image';
import Sound from 'react-native-nitro-sound';

import { useNetworkImageHandler } from '../../../hooks';

import { WordCard } from '../../kz/WordCard';
import { LetterArt, NumberArt, ShapeWordArt, tintFor } from '../../kz/LearnArt';
import { VehiclePic } from '../../kz/LearnPictures';

export const AlphabetComponent = ({
  kind,
  index = 0,
  letter,
  soundFile,
  URI,
  playingSound,
  setPlayingSound,
  onPress,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const {imageError, setImageError, isConnected} = useNetworkImageHandler();

  useEffect(() => {
    let listener;
    if (isPlaying) {
      listener = Sound.addPlaybackEndListener(() => {
        setIsPlaying(false);
        setPlayingSound(null);
        if (listener) {
          Sound.removePlaybackEndListener(listener);
        }
      });
    }
    return () => {
      if (listener) {
        Sound.removePlaybackEndListener(listener);
      }
    };
  }, [isPlaying, setPlayingSound]);

  const playPause = async () => {
    if (!isConnected) {
      // Alert the user about the lack of internet connection
      Alert.alert(
        'No Internet Connection',
        'Please check your connection and try again.',
        [{text: 'OK'}],
        {cancelable: false},
      );
      return;
    }
    if (isPlaying) {
      console.log('Sound is already playing. Please wait for it to finish.');
      return;
    }

    if (playingSound && playingSound !== letter) {
      console.log('Another sound is already playing. Please wait.');
      return;
    }

    try {
      setIsPlaying(true);
      setPlayingSound(letter);
      await Sound.startPlayer(soundFile);
      console.log(`Playback started for ${letter}`);
    } catch (error) {
      console.error(`Failed to play sound for letter ${letter}:`, error);
      setIsPlaying(false);
      setPlayingSound(null);
    }
  };

  return (
    <WordCard
      label={letter}
      tint={kind === 'letter' ? tintFor(index).fill : kind ? tintFor(index).soft : undefined}
      art={
        kind === 'letter' ? <LetterArt letter={String(letter)} size={110} />
        : kind === 'number' ? <NumberArt n={letter} size={110} dot={tintFor(index + 2).fill} />
        : kind === 'shape' ? <ShapeWordArt name={letter} size={96} />
        : kind === 'vehicle' ? <VehiclePic name={letter} size={120} />
        : undefined
      }
      uri={imageError ? null : URI}
      offline={!isConnected}
      playing={isPlaying}
      onPress={onPress || playPause}
    />
  );
};
