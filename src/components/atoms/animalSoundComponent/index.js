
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
import { AnimalPic, hasAnimalPic } from '../../kz/LearnPictures';

export const AnimalSoundComponent = ({
  letter,
  soundFile,
  URI,
  setPlayingSound,
  playingSound,
  onPress,
}) => {
  const {imageError, setImageError, isConnected} = useNetworkImageHandler();
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  useEffect(() => {
    let listener;
    const setupListener = () => {
      listener = Sound.addPlaybackEndListener(() => {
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
  }, [setPlayingSound]);

  const playPause = async () => {
    if (isButtonDisabled) return;
    setIsButtonDisabled(true);

    setTimeout(() => {
      setIsButtonDisabled(false);
    }, 1000);

    if (!isConnected) {
      Alert.alert(
        'No Internet Connection',
        'Please check your connection and try again.',
        [{text: 'OK'}],
      );
      return;
    }

    try {
      setPlayingSound(letter);
      await Sound.startPlayer(soundFile);
    } catch (error) {
      console.error(`Failed to play sound for ${letter}:`, error);
      setPlayingSound(null);
    }
  };

  return (
    <WordCard
      label={letter}
      art={hasAnimalPic(letter) ? <AnimalPic name={letter} size={126} /> : undefined}
      uri={imageError ? null : URI}
      offline={!isConnected}
      playing={playingSound === letter}
      onPress={onPress || playPause}
    />
  );
};

