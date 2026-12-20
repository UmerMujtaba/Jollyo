import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ScrollView, View } from 'react-native';
import useSound from '../../../hooks/buttonClickHook';
import { soundAssets } from '../../../constants';
import { PronunciationsDataList } from '../../../utils/soundsListData';
import { SoundItemComponent } from '../../atoms';
import { TAB_BAR_SPACE } from '../../kz';

// 2-column category grid; Poems & Songs is a full-width row at the end.
export const SoundItemListContainer = () => {
  const navigation = useNavigation();
  const playSound = useSound(soundAssets.click);
  const handlePress = screenName => {
    if (playSound) playSound();
    navigation.navigate(screenName);
  };
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 14, paddingHorizontal: 24, paddingBottom: TAB_BAR_SPACE + 24 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {PronunciationsDataList.map(item => (
          <SoundItemComponent
            key={item.title}
            title={item.title}
            wide={item.title === 'Poems'}
            onPress={() => handlePress(item.screenName)}
          />
        ))}
      </View>
    </ScrollView>
  );
};
