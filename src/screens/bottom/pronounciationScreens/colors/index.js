import { palette } from '../../../../theme';
import {useNavigation} from '@react-navigation/native';
import React, {useEffect} from 'react';
import {
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Tts from 'react-native-tts';

import {useLoaderProvider} from '../../../../contextAPI';
import {ColorsData} from '../../../../utils/colorsData';
import {styles} from './styles';
import { WordCard } from '../../../../components/kz/WordCard';
import {isTablet, rhp} from '../../../../constants/dimensions';
import {Strings} from '../../../../constants/strings';
import { CustomAppBar } from '../../../../components/atoms';

const ColorsScreen = () => {
  const [speaking, setSpeaking] = React.useState(null);
  const {setLoader} = useLoaderProvider();
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      setLoader(false);
    }, 1000);
    return () => setLoader(false);
  }, [setLoader]);

  const renderItem = ({item}) => {
    console.log('🚀 ~ renderItem ~ item:', item);
    const {letter, color} = item;

    const handleSpeakerPress = () => {
      Tts.speak(letter);
      Tts.setDefaultVoice('com.apple.speech.synthesis.voice.Albert');
      Tts.setDefaultPitch(0.7);
      Tts.setDefaultRate(0.5, true);
    };

    return (
      <WordCard
        label={letter}
        swatch={color}
        playing={speaking === letter}
        onPress={() => {
          setSpeaking(letter);
          handleSpeakerPress();
          setTimeout(() => setSpeaking(null), 1600);
        }}
      />
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.page }]}>
      <View
        style={{
          marginTop: isTablet ? rhp(20) : rhp(10),
        }}>
        <CustomAppBar
          title={Strings.colors}
          onBackPress={() => navigation.goBack()}
          back
        />
      </View>
      <FlatList
        data={ColorsData}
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

export default ColorsScreen;
