import { palette } from '../../../../theme';
import React, {useEffect, useState} from 'react';
import {FlatList, ImageBackground, View} from 'react-native';

import {useLoaderProvider} from '../../../../contextAPI';
import {numbersData} from '../../../../utils/numbersScreenData';
import {styles} from './styles';
import {useNavigation} from '@react-navigation/native';
import {isTablet, rhp} from '../../../../constants/dimensions';
import {Strings} from '../../../../constants/strings';
import { AlphabetComponent, CustomAppBar } from '../../../../components/atoms';

const NumbersScreen = () => {
  const [playingSound, setPlayingSound] = useState(null);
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
    const {letter, image, soundFile} = item;
    return (
      <AlphabetComponent
        kind="number"
        index={index}
        letter={letter}
        URI={image}
        soundFile={soundFile}
        playingSound={playingSound}
        setPlayingSound={setPlayingSound}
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
          title={Strings.numbers}
          back
          onBackPress={() => navigation.goBack()}
        />
      </View>
      <FlatList
        data={numbersData}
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

export default NumbersScreen;
