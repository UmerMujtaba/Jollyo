import React, { useEffect, useState } from 'react';
import { AppState, BackHandler, Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import auth from '@react-native-firebase/auth';
import { addExtraMinutes, selectScreenTime, tick } from '../../redux/slices/timerSlice';
import { palette, space } from '../../theme';
import { Icon } from './Icon';
import { Kiddu } from './Kiddu';
import { KZButton } from './KZButton';
import { BodyLg, Hero, Label } from './KZText';
import { ParentalGate } from './ParentalGate';

const STEP = 5; // seconds per tick

/**
 * Counts screen time while the app is in the foreground and shows the
 * "Time's up! Let's take a break" overlay at the parent's daily limit.
 * Only a grown-up (parental gate) can add 15 more minutes.
 */
export const ScreenTimeGuard = ({ enabled: enabledProp = true }) => {
  const [user, setUser] = useState(auth().currentUser);
  useEffect(() => auth().onAuthStateChanged(setUser), []);
  const enabled = enabledProp && !!user;
  const dispatch = useDispatch();
  const { timesUp } = useSelector(selectScreenTime);
  const [active, setActive] = useState(AppState.currentState === 'active');
  const [gate, setGate] = useState(false);
  const [bye, setBye] = useState(false);

  useEffect(() => {
    const sub = AppState.addEventListener('change', s => setActive(s === 'active'));
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (!enabled || !active || timesUp) return undefined;
    const id = setInterval(() => dispatch(tick(STEP)), STEP * 1000);
    return () => clearInterval(id);
  }, [enabled, active, timesUp, dispatch]);

  if (!enabled) return null;
  return (
    <Modal visible={timesUp} animationType="fade" statusBarTranslucent onRequestClose={() => {}}>
      <View style={styles.root}>
        <View style={styles.moon} />
        <Kiddu pose="sleep" size={250} accessibilityLabel="Kiddu sleeping" />
        <Hero style={styles.title} accessibilityRole="header">Time's up!</Hero>
        <BodyLg style={styles.sub}>{bye ? 'See you tomorrow! Sweet dreams.' : "Let's take a break. Kiddu is sleepy too!"}</BodyLg>
        <View style={styles.actions}>
          <KZButton
            title="Bye-bye, Kiddu!"
            variant="sun"
            onPress={() => {
              setBye(true);
              if (Platform.OS === 'android') BackHandler.exitApp();
            }}
          />
          <Pressable onPress={() => setGate(true)} accessibilityRole="button" style={styles.more} hitSlop={8}>
            <Icon name="lock" size={20} color={palette.white} />
            <Label style={{ color: palette.white }}>Grown-ups: more time</Label>
          </Pressable>
        </View>
      </View>
      <ParentalGate
        visible={gate}
        reason="Adding screen time is for grown-ups."
        onCancel={() => setGate(false)}
        onPass={() => {
          setGate(false);
          dispatch(addExtraMinutes(15));
        }}
      />
    </Modal>
  );
};
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#3B2F7A', alignItems: 'center', justifyContent: 'center', padding: space.xl, gap: space.md },
  moon: { position: 'absolute', top: 90, right: 50, width: 80, height: 80, borderRadius: 40, backgroundColor: palette.sunSoft },
  title: { color: palette.white, textAlign: 'center' },
  sub: { color: '#DCD2FD', textAlign: 'center' },
  actions: { alignSelf: 'stretch', gap: space.lg, marginTop: space.xl, alignItems: 'center' },
  more: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 48 },
});
export default ScreenTimeGuard;
