
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  View
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { say } from '../../../services/ttsSafe';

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

  // Letters and numbers are said with the app's one voice (same as every other screen),
  // instead of recorded clips that had a different voice and needed the internet.
  useEffect(() => {
    if (!isPlaying) return undefined;
    const t = setTimeout(() => { setIsPlaying(false); if (setPlayingSound) setPlayingSound(null); }, 900);
    return () => clearTimeout(t);
  }, [isPlaying, setPlayingSound]);

  const playPause = () => {
    say(String(letter));
    setIsPlaying(true);
    if (setPlayingSound) setPlayingSound(letter);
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
