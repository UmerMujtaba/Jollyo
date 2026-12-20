import { Avatar } from '../../../components/kz/Avatar';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { CalendarComponent } from '../../../components/atoms';
import { Body, H1, H2, Icon, IconButton, InlineError, Label, ParentalGate, TAB_BAR_SPACE } from '../../../components/kz';
import { MenuContainer } from '../../../components/molecules';
import { ScreenNames } from '../../../constants/strings';
import { selectPlayedThisWeek, selectScreenTime } from '../../../redux/slices/timerSlice';
import { setUserData } from '../../../redux/slices/userDataSlice';
import { KidSafeBanner } from '../../../services/ads/KidSafeBanner';
import { friendlyMessage, withRetry } from '../../../services/net/withRetry';
import { palette, radius, space } from '../../../theme';
import { REWARD_KEYS } from '../../../games/stickers';

// The parent zone is behind a grown-ups check once per app session.
let parentGatePassed = false;

const genderLabel = g => (g === 'boy' || g === 'male' ? 'Boy' : g === 'girl' || g === 'female' ? 'Girl' : null);

const SettingsScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { username, gender, age, avatar } = useSelector(state => state.userReducer);
  const rewards = useSelector(state => state.rewardsReducer) || {};
  const played = useSelector(selectPlayedThisWeek);
  const { usedSec } = useSelector(selectScreenTime);
  const [gateOpen, setGateOpen] = useState(!parentGatePassed);
  const [error, setError] = useState(null);
  const userId = auth().currentUser?.uid;

  const load = useCallback(async () => {
    if (!userId) return;
    setError(null);
    try {
      const doc = await withRetry(() => firestore().collection('users').doc(userId).get(), { retries: 2 });
      if ((typeof doc.exists === 'function' ? doc.exists() : doc.exists)) {
        const d = doc.data() || {};
        // Only replace the cached profile with a finished one (a new account's doc holds just the email).
        if (d.username) dispatch(setUserData({ username: d.username, gender: d.gender, age: d.age, avatar: d.avatar }));
      }
    } catch (e) {
      if (!username) setError(friendlyMessage(e));
    }
  }, [userId, dispatch]);
  useEffect(() => { load(); }, [load]);

  const stickers = REWARD_KEYS.reduce((n, k) => n + (rewards[k]?.length || 0), 0);
  const details = [age ? `${age} years` : null, genderLabel(gender)].filter(Boolean).join(' · ');

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + space.lg, paddingBottom: TAB_BAR_SPACE + space.xl }} showsVerticalScrollIndicator={false}>
        <View style={styles.pad}>
          <View style={styles.zone}>
            <Icon name="shield" size={18} color={palette.purpleStrong} />
            <Label style={{ color: palette.purpleStrong }}>PARENT ZONE</Label>
          </View>
          <H1 accessibilityRole="header">Settings</H1>
          {error ? <View style={{ marginTop: space.md }}><InlineError message={error} onRetry={load} /></View> : null}

          <View style={styles.profile}>
            <Avatar avatar={avatar} gender={gender} size={68} />
            <View style={styles.flex}>
              <H2>{username || 'Your child'}</H2>
              {details ? <Body>{details}</Body> : null}
            </View>
            <IconButton icon="draw" onPress={() => navigation.navigate(ScreenNames.AuthStack, { screen: ScreenNames.profile, params: { editing: true } })} accessibilityLabel="Edit profile" />
          </View>

          <CalendarComponent
            playedDays={played}
            stats={[
              { label: 'Today', value: `${Math.floor(usedSec / 60)} min`, tint: palette.skySoft },
              { label: 'Days', value: String(played.length), tint: palette.sunSoft },
              { label: 'Stickers', value: String(stickers), tint: palette.coralSoft },
            ]}
          />
          <MenuContainer />
          <KidSafeBanner placement="parentZone" />
        </View>
      </ScrollView>
      <ParentalGate
        visible={gateOpen}
        reason="The parent zone is for grown-ups."
        onPass={() => { parentGatePassed = true; setGateOpen(false); }}
        onCancel={() => { setGateOpen(false); navigation.navigate(ScreenNames.homeNavigator); }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  pad: { paddingHorizontal: space.xl },
  flex: { flex: 1 },
  zone: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: palette.purpleSoft, borderRadius: radius.lg, padding: space.lg, marginTop: space.lg, marginBottom: space.lg },
  avatar: { width: 68, height: 68, borderRadius: 34, borderWidth: 3, borderColor: palette.white, backgroundColor: palette.mintSoft },
});

export default SettingsScreen;
