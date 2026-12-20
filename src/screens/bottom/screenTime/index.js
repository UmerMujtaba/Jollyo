import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { useDispatch, useSelector } from 'react-redux';
import { IconButton, KZButton, Label, Title } from '../../../components/kz';
import { selectScreenTime, setDailyLimit } from '../../../redux/slices/timerSlice';
import { fontFamily, palette } from '../../../theme';

const STEPS = [15, 30, 45, 60];

// Screen Time (design): ring of minutes used today, daily limit chips, Save.
const ScreenTimeScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { usedSec, limitMin } = useSelector(selectScreenTime);
  const [pick, setPick] = useState(limitMin);
  const [saving, setSaving] = useState(false);
  const usedMin = Math.floor(usedSec / 60);
  const limitSec = pick * 60;
  const pct = Math.min(1, limitSec ? usedSec / limitSec : 0);
  const left = Math.max(0, Math.ceil((limitSec - usedSec) / 60));
  const r = 88;
  const c = 2 * Math.PI * r;
  const low = left <= 5;

  const save = async () => {
    setSaving(true);
    dispatch(setDailyLimit(pick));
    const uid = auth().currentUser?.uid;
    if (uid) {
      // Saved on this device right away; the cloud copy is a backup.
      firestore().collection('users').doc(uid).set({ screenTimeLimitMinutes: pick }, { merge: true }).catch(() => {});
    }
    setSaving(false);
    navigation.goBack();
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <View style={styles.top}>
        <IconButton icon="back" onPress={() => navigation.goBack()} accessibilityLabel="Go back" />
        <Title style={{ flex: 1, fontSize: 20 }} accessibilityRole="header">Screen Time</Title>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={styles.center}>
          <View style={styles.ring} accessible accessibilityLabel={`${usedMin} of ${pick} minutes used today`}>
            <Svg width={220} height={220} viewBox="0 0 200 200" style={{ position: 'absolute' }}>
              <Circle cx={100} cy={100} r={r} stroke={palette.sunken} strokeWidth={18} fill="none" />
              <Circle cx={100} cy={100} r={r} stroke={low ? palette.oops : palette.mint} strokeWidth={18} fill="none" strokeLinecap="round"
                strokeDasharray={`${c * pct} ${c}`} transform="rotate(-90 100 100)" />
            </Svg>
            <Text style={styles.big}>{usedMin}<Text style={styles.unit}> min</Text></Text>
            <Label style={{ color: palette.inkMuted }}>{`of ${pick} used today`}</Label>
          </View>
          <View style={[styles.pill, low && { backgroundColor: palette.oopsSoft }]}>
            <Label style={{ color: low ? palette.oopsStrong : palette.mintStrong, fontSize: 15 }}>{`${left} ${left === 1 ? 'minute' : 'minutes'} left today`}</Label>
          </View>
        </View>
        <View style={styles.pad}>
          <Title>Daily limit</Title>
          <View style={styles.steps} accessibilityRole="radiogroup">
            {STEPS.map(m => {
              const on = m === pick;
              return (
                <Pressable key={m} onPress={() => setPick(m)} accessibilityRole="radio" accessibilityState={{ checked: on }}
                  accessibilityLabel={`${m} minutes`} style={[styles.step, on && styles.stepOn]}>
                  <Text style={styles.stepNum}>{m}</Text>
                  <Label style={{ fontSize: 12 }}>min</Label>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
      <View style={[styles.footer, { bottom: insets.bottom + 40 }]}>
        <KZButton title="Save" onPress={save} loading={saving} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingBottom: 8 },
  center: { alignItems: 'center', gap: 12, paddingTop: 14, paddingHorizontal: 24 },
  ring: { width: 240, height: 240, borderRadius: 120, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', elevation: 3, shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 } },
  big: { fontFamily: fontFamily.display, fontSize: 54, lineHeight: 60, color: palette.ink },
  unit: { fontSize: 24 },
  pill: { height: 34, paddingHorizontal: 14, borderRadius: 999, backgroundColor: palette.mintSoft, justifyContent: 'center' },
  pad: { paddingHorizontal: 24, paddingTop: 22, gap: 12 },
  steps: { flexDirection: 'row', gap: 10 },
  step: { flex: 1, height: 72, borderRadius: 18, borderWidth: 1.5, borderColor: palette.line, backgroundColor: palette.card, alignItems: 'center', justifyContent: 'center' },
  stepOn: { backgroundColor: palette.sun, borderColor: palette.sun },
  stepNum: { fontFamily: fontFamily.display, fontSize: 22, lineHeight: 26, color: palette.ink },
  footer: { position: 'absolute', left: 24, right: 24 },
});
export default ScreenTimeScreen;
