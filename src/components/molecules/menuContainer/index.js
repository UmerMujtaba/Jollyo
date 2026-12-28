import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import { ScreenNames, Strings, soundAssets } from '../../../constants';
import { navigateReset } from '../../../navigationHandler/navigationRef';
import { resetProgress } from '../../../redux/slices/alphabetsExerciseSlice';
import { resetRewardsData } from '../../../redux/slices/rewardsSlice';
import { resetGameProgress } from '../../../redux/slices/gameProgressSlice';
import { resetUserData } from '../../../redux/slices/userDataSlice';
import { MenuItemTile } from '../../atoms';
import { styles } from './styles';
import { signOut } from '../../../helper';
import { useSound } from '../../../hooks';

export const MenuContainer = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const playSound = useSound(soundAssets.click);

  const handleClearData = () => {
    if (playSound) {
      playSound();
    }
    dispatch(resetUserData());
    // dispatch(resetTimer());
    dispatch(resetRewardsData());
    dispatch(resetGameProgress());
    dispatch(resetProgress());

    setTimeout(() => {
      signOut();
      navigateReset(ScreenNames.AuthStack, { screen: ScreenNames.loginScreen });
    }, 400);
  };

  const handlePremium = () => {
    if (playSound) {
      playSound();
    }
    navigation.navigate(ScreenNames.premiumScreen);
  };
  const handleUserGuide = () => {
    if (playSound) {
      playSound();
    }
    navigation.navigate(ScreenNames.userGuide);
  };

  return (
    <View style={styles.container}>
      <MenuItemTile index={0} icon="user" title={Strings.kidsProfileSetting} subHeading={Strings.manageYourKidsProfile}
        onPress={() => navigation.navigate(ScreenNames.AuthStack, { screen: ScreenNames.profile, params: { editing: true } })} />
      {/* Version 2: detailed Kid Activity Stats screen (the Settings "This week" card covers v1).
      <MenuItemTile index={1} icon="stats" title={Strings.kidActivityStats} subHeading={Strings.reviewYourKidGoals}
        onPress={() => navigation.navigate(ScreenNames.UnderProgressScreen)} />
      */}
      <MenuItemTile index={2} icon="book" title={Strings.userGuide} subHeading={Strings.goThroughGuideForApp} onPress={handleUserGuide} />
      <MenuItemTile index={3} icon="clock" title="Manage Screen Time" subHeading="Daily limit for play time"
        onPress={() => navigation.navigate(ScreenNames.screenTimeScreen)} />
      <MenuItemTile index={4} icon="crown" title="Premium" tag="PRO" subHeading="Unlock everything, no ads" onPress={handlePremium} />
      <MenuItemTile danger icon="logout" title={Strings.logout} subHeading={Strings.seeYouSoon} onPress={handleClearData} />
    </View>
  );
};
