import { palette } from '../../../theme';
import React, { useState } from 'react';
import { Alert, ImageBackground, StatusBar, Text, View } from 'react-native';

import { ScreenNames } from '../../../constants/strings';
import { navigateReset } from '../../../navigationHandler/navigationRef';

import { saveUserProfile } from '../../../services/firebase/db';
import { useNavigation } from '@react-navigation/native';
import { BodyLg, H1, KZButton, TopBar } from '../../../components/kz';

import { InterestsSelection } from '../../../components/molecules';

const KidsInterestSelectionScreen = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const navigation = useNavigation();

  const handleSelectionChange = newSelectedItems => {
    setSelectedItems(newSelectedItems);
  };

  const handleCompletePress = () => {
    if (selectedItems.length === 0) {
      Alert.alert(
        'Selection Required',
        'Please select at least one interest to proceed.',
        [{ text: 'OK' }],
      );
    } else {
      // Keep the picks with the child's profile (background save; offline is fine).
      saveUserProfile({ interests: selectedItems }).catch(() => {});
      navigateReset('BottomStack', { screen: ScreenNames.homeScreen });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: palette.page }}>
      <TopBar onBack={() => navigation.goBack()} progress={1} caption="2 of 2" />
      <InterestsSelection
        onSelectionChange={handleSelectionChange}
        header={
          <View style={{ paddingHorizontal: 24, marginBottom: 20 }}>
            <H1 accessibilityRole="header">What do you love?</H1>
            <BodyLg>Pick as many as you like.</BodyLg>
          </View>
        }
      />
      <View style={{ position: 'absolute', left: 24, right: 24, bottom: 36 }}>
        <KZButton
          title={selectedItems.length ? `Continue · ${selectedItems.length} picked` : 'Pick at least one'}
          disabled={selectedItems.length === 0}
          onPress={handleCompletePress}
        />
      </View>
    </View>
  );
};

export default KidsInterestSelectionScreen;
