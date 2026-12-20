import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { ScreenNames } from '../../constants';
import CanvasScreen from '../../screens/bottom/canvas';
import RewardsScreen from '../../screens/bottom/reward';
import SettingsScreen from '../../screens/bottom/setting';
import HomeNavigator from '../homeStack';
import PronunciationNavigator from '../pronounciationStack';
import { KZTabBar } from '../../components/kz';

const Tab = createBottomTabNavigator();

// The bar itself is drawn by KZTabBar (icons, labels and placement live there).
export const Bottom = () => (
  <Tab.Navigator tabBar={props => <KZTabBar {...props} />} screenOptions={{ headerShown: false }}>
    <Tab.Screen name={ScreenNames.homeNavigator} component={HomeNavigator} />
    <Tab.Screen name={ScreenNames.pronunciationNavigator} component={PronunciationNavigator} />
    <Tab.Screen name={ScreenNames.canvasScreen} component={CanvasScreen} />
    <Tab.Screen name={ScreenNames.rewardScreen} component={RewardsScreen} />
    <Tab.Screen name={ScreenNames.settingScreen} component={SettingsScreen} />
  </Tab.Navigator>
);

export default Bottom;
