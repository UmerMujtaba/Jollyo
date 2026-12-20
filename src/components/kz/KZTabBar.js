import React, { useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HapticFeedback from 'react-native-haptic-feedback';
import { palette, radius, shadow, size } from '../../theme';
import { Icon } from './Icon';
import { Label } from './KZText';

// Floating 5-tab bar: icon-only inactive tabs, active tab grows into a soft pill with its label.
export const TAB_META = {
  HomeNavigator: { icon: 'games', label: 'Games', soft: palette.skySoft },
  PronunciationNavigator: { icon: 'speak', label: 'Speak', soft: palette.mintSoft },
  canvasScreen: { icon: 'draw', label: 'Draw', soft: palette.coralSoft },
  RewardsScreen: { icon: 'rewards', label: 'Rewards', soft: palette.sunSoft },
  SettingsScreen: { icon: 'settings', label: 'Parents', soft: palette.purpleSoft },
};

// Bottom offset of the bar: above the gesture bar / 3-button navigation on every phone.
export const tabBarBottom = insetsBottom => Math.max(insetsBottom, 8) + 8;

export const KZTabBar = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const a = Keyboard.addListener('keyboardDidShow', () => setKeyboard(true));
    const b = Keyboard.addListener('keyboardDidHide', () => setKeyboard(false));
    return () => { a.remove(); b.remove(); };
  }, []);

  // Inner screens (a tab's stack past its first screen) are full-screen, as in the design.
  const focusedRoute = state.routes[state.index];
  if ((focusedRoute?.state?.index ?? 0) > 0 || keyboard) return null;

  // Narrow phones (< 360pt usable) drop the active label so nothing overflows or clips.
  const barW = Math.min(width, 600) - 32;
  const showLabel = barW >= 330;
  const tabSize = Math.max(44, Math.min(size.touch, Math.floor((barW - 20) / (showLabel ? 6.2 : 5.4))));

  return (
    <View style={[styles.wrap, { bottom: tabBarBottom(insets.bottom), width: barW, left: (width - barW) / 2 }]} pointerEvents="box-none">
      <View style={styles.bar} accessibilityRole="tablist">
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const meta = TAB_META[route.name] || { icon: 'games', label: route.name, soft: palette.skySoft };
          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              HapticFeedback.trigger('selection', { enableVibrateFallback: false });
              navigation.navigate(route.name);
            }
          };
          return (
            <Pressable key={route.key} onPress={onPress} accessibilityRole="tab" accessibilityState={{ selected: focused }}
              accessibilityLabel={meta.label} hitSlop={6}
              style={[styles.tab, { minWidth: tabSize, height: tabSize }, focused && [styles.tabOn, { backgroundColor: meta.soft }, showLabel && styles.tabOnWide]]}>
              <Icon name={meta.icon} size={tabSize >= 52 ? 26 : 24} color={focused ? palette.ink : palette.inkMuted} />
              {focused && showLabel ? <Label numberOfLines={1}>{meta.label}</Label> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};
// Space screens leave at the bottom for the bar (bar height + gap + typical inset).
export const TAB_BAR_SPACE = size.tabbar + 28;
const styles = StyleSheet.create({
  wrap: { position: 'absolute' },
  bar: { height: size.tabbar, backgroundColor: palette.card, borderRadius: radius.xl, borderWidth: 1, borderColor: palette.lineSoft, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10, ...shadow.lift },
  tab: { borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  tabOn: { flexDirection: 'row', gap: 6 },
  tabOnWide: { paddingHorizontal: 14 },
});
export default KZTabBar;
