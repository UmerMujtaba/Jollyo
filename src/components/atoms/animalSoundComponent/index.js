// @refresh reset
import React from 'react';
import { useNetworkImageHandler } from '../../../hooks';
import { WordCard } from '../../kz/WordCard';
import { AnimalPic, hasAnimalPic } from '../../kz/LearnPictures';
import { speak } from '../../kz/QuizScaffold';

// One timer for the whole board: only one card shows its speech bubble at a time.
let bubbleTimer = null;

// Animal card on the Speak board: tapping says the animal's name (text-to-speech, works offline).
export const AnimalSoundComponent = ({ letter, URI, setPlayingSound, playingSound, onPress }) => {
  const { imageError } = useNetworkImageHandler();

  const sayName = () => {
    speak(letter);
    if (setPlayingSound) {
      setPlayingSound(letter);
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => setPlayingSound(null), 1400);
    }
  };

  return (
    <WordCard
      label={letter}
      art={hasAnimalPic(letter) ? <AnimalPic name={letter} size={126} /> : undefined}
      uri={imageError ? null : URI}
      playing={playingSound === letter}
      onPress={onPress || sayName}
    />
  );
};
