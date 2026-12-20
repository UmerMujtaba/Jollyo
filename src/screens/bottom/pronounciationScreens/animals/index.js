import { palette } from '../../../../theme';
import React, {useEffect, useState} from 'react';
import {
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Tts from 'react-native-tts';
import Sound from 'react-native-nitro-sound';

import {isTablet, rhp} from '../../../../constants/dimensions';
import {useLoaderProvider} from '../../../../contextAPI';
import {AnimalsData} from '../../../../utils/animalsData';
import {styles} from './styles';
import {useNavigation} from '@react-navigation/native';
import {Strings} from '../../../../constants/strings';
import { AnimalSoundComponent, CustomAppBar } from '../../../../components/atoms';

const AnimalsScreen = () => {
  const [playingSound, setPlayingSound] = useState(null);
  const {setLoader} = useLoaderProvider();
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => setLoader(false), 1000);
    return () => {
      clearTimeout(timer);
      Sound.stopPlayer();
    };
  }, [setLoader]);

  const stopAndGoBack = async () => {
    await Sound.stopPlayer();
    setPlayingSound(null);
    navigation.goBack();
  };

  const renderItem = ({item}) => {
    const {letter, image, soundFile} = item;

    const handleSpeakerPress = () => {
      console.log('🚀 ~ handleSpeakerPress ~ item:', item);
      const word = item.letter;
      console.log('🚀 ~ handleSpeakerPress ~ word:', word);
      Tts.speak(word);
      Tts.setDefaultVoice('com.apple.speech.synthesis.voice.Albert');
      Tts.setDefaultPitch(0.7);
      Tts.setDefaultRate(0.5, true);
    };

    return (
      <View>
        <AnimalSoundComponent
          letter={letter}
          URI={image}
          soundFile={soundFile}
          setPlayingSound={setPlayingSound}
          playingSound={playingSound}
        />
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.page }]}>
      <View
        style={{
          marginTop: isTablet ? rhp(20) : rhp(10),
        }}>
        <CustomAppBar
          title={Strings.animals}
          onBackPress={stopAndGoBack}
          back
        />
      </View>
      <FlatList
        data={AnimalsData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapperStyle}
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default AnimalsScreen;

