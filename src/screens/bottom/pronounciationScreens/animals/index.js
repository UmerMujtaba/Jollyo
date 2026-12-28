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
      Tts.stop();
    };
  }, [setLoader]);

  const stopAndGoBack = () => {
    Tts.stop();
    setPlayingSound(null);
    navigation.goBack();
  };

  const renderItem = ({item}) => {
    const {letter, image} = item;

    return (
      <View>
        <AnimalSoundComponent
          letter={letter}
          URI={image}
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

