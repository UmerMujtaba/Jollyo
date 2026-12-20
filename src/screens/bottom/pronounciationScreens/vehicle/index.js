import { palette } from '../../../../theme';
import React, {useEffect} from 'react';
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
import {VehiclesData} from '../../../../utils/vehiclesData';
import {styles} from './styles';
import {useNavigation} from '@react-navigation/native';
import {Strings} from '../../../../constants/strings';
import { AlphabetComponent, CustomAppBar } from '../../../../components/atoms';

const Vehicle = () => {
  const {setLoader} = useLoaderProvider();
  const navigation = useNavigation();
  useEffect(() => {
    setTimeout(() => {
      setLoader(false);
    }, 1000);
    return () => setLoader(false);
  }, [setLoader]);
  const renderItem = ({item, index}) => {
    console.log('🚀 ~ renderItem ~ item:', item);
    const {letter, image} = item;
    const handleSpeakerPress = () => {
      console.log('🚀 ~ handleSpeakerPress ~ item:', item);
      const word = item.letter;
      console.log('🚀 ~ handleSpeakerPress ~ word:', word);
      Tts.stop();
      Tts.speak(word, { rate: 0.48, pitch: 1.0 });
    };
    return (
      <View>
        <AlphabetComponent
          kind="vehicle"
          index={index}
          letter={letter}
          URI={image}
          onPress={handleSpeakerPress}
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
          title={Strings.vehicles}
          onBackPress={() => navigation.goBack()}
          back
        />
      </View>
      <FlatList
        data={VehiclesData}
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

export default Vehicle;
