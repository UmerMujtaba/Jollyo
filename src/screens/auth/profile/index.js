import { palette } from '../../../theme';
import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import { ImageBackground, StatusBar, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { saveUserProfile } from '../../../services/firebase/db';
import { friendlyMessage } from '../../../services/net/withRetry';
import { Image, Pressable, ScrollView } from 'react-native';
import { AnimalFace, Avatar, AVATARS, BodyLg, H1, H2, InlineError, KZButton, Label, Title, TopBar } from '../../../components/kz';
import { setAvatar } from '../../../redux/slices/userDataSlice';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { navigateReset } from '../../../navigationHandler/navigationRef';
import { CustomTextInput } from '../../../components/atoms';

import { setAge, setGender, setUsername } from '../../../redux/slices';
import { ScreenNames } from '../../../constants';

const ProfileScreen = ({ route }) => {
  const editing = !!route?.params?.editing;
  const [usernameErrorMessage, setUsernameErrorMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const userId = auth().currentUser?.uid;
  // const [userData, setUserData] = useState(null);

  const { username, gender, age, avatar } = useSelector(
    state => state.userReducer,
  );

  const secondInputRef = useRef();

  const [saving, setSaving] = useState(false);
  const saveUserDataToFirebase = async () => {
    await saveUserProfile({ username: username.trim(), gender, age, avatar: avatar || null });
  };

  const handleUsernameChange = text => {
    dispatch(setUsername(text));
    setUsernameErrorMessage('');
    setErrorMessage('');
  };

  const validateUsername = () => {
    if (username.trim().length < 2) {
      setUsernameErrorMessage('Please type a name (2 letters or more).');
      return false;
    }
    return true;
  };

  const handleNextPress = async () => {
    if (!validateUsername()) return;
    if (!age || age < 3) return setErrorMessage('Please pick an age.');
    if (!gender) return setErrorMessage('Please pick Boy, Girl or Other.');
    setSaving(true);
    try {
      await saveUserDataToFirebase();
      navigateReset(ScreenNames.interestScreen);
    } catch (e) {
      setErrorMessage(friendlyMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const pickGender = g => {
    dispatch(setGender({ gender: g }));
    setErrorMessage('');
  };
  return (
    <View style={{ flex: 1, backgroundColor: palette.page }}>
      <TopBar
        progress={0.5}
        caption="1 of 2"
        onBack={editing ? () => navigation.goBack() : undefined}
      />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: 140,
          gap: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: 32,
              backgroundColor: palette.sunSoft,
              borderWidth: 3,
              borderColor: palette.sun,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: palette.ink,
              shadowOpacity: 0.1,
              shadowRadius: 11,
              shadowOffset: { width: 0, height: 8 },
              elevation: 3,
            }}
          >
            <Avatar
              avatar={avatar}
              gender={gender}
              size={86}
              border={false}
              style={{
                backgroundColor: 'transparent',
                elevation: 0,
                shadowOpacity: 0,
              }}
            />
          </View>
          <View style={{ flex: 1 }}>
            <H1 accessibilityRole="header">Who's playing?</H1>
            <BodyLg>Make a buddy profile.</BodyLg>
          </View>
        </View>

        <View
          style={{
            backgroundColor: palette.card,
            borderRadius: 28,
            borderWidth: 1,
            borderColor: '#EFE6D8',
            padding: 16,
            overflow: 'hidden',
            shadowColor: palette.ink,
            shadowOpacity: 0.08,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 8 },
            elevation: 2,
          }}
        >
          <Label style={{ marginBottom: 8 }}>Pick an avatar</Label>
          {/* Scrolls sideways inside the card, so any number of avatars fits on narrow phones. */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled
            style={{ marginHorizontal: -16 }}
            contentContainerStyle={{ paddingHorizontal: 12, gap: 6 }}
            accessibilityRole="radiogroup"
          >
            {AVATARS.map(a => {
              const on = (avatar || null) === a.key;
              return (
                <Pressable
                  key={a.key}
                  onPress={() => {
                    dispatch(setAvatar(a.key));
                    setErrorMessage('');
                  }}
                  hitSlop={4}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={`${a.label} avatar`}
                  style={{
                    padding: 4,
                    borderRadius: 40,
                    borderWidth: 4,
                    borderColor: on ? palette.sky : 'transparent',
                  }}
                >
                  <Avatar avatar={a.key} size={52} />
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View>
          <Label style={{ marginBottom: 8 }}>Name</Label>
          <CustomTextInput
            icon="user"
            placeholder="Child's name"
            value={username}
            onChangeText={handleUsernameChange}
            returnKeyType="done"
            autoCapitalize="words"
            style={usernameErrorMessage ? { borderColor: palette.oops } : null}
          />
          {usernameErrorMessage ? (
            <Label style={{ color: palette.oopsStrong, marginTop: 6 }}>
              {usernameErrorMessage}
            </Label>
          ) : null}
        </View>

        <View>
          <Label style={{ marginBottom: 8 }}>Age</Label>
          <View
            style={{ flexDirection: 'row', gap: 8 }}
            accessibilityRole="radiogroup"
          >
            {[3, 4, 5, 6, 7, 8].map(a => (
              <Pressable
                key={a}
                onPress={() => dispatch(setAge(a))}
                accessibilityRole="radio"
                accessibilityState={{ checked: age === a }}
                accessibilityLabel={`${a} years`}
                style={{
                  flex: 1,
                  height: 56,
                  borderRadius: 18,
                  borderWidth: 1.5,
                  borderColor: age === a ? palette.sun : palette.line,
                  backgroundColor: age === a ? palette.sun : palette.card,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <H2>{a}</H2>
              </Pressable>
            ))}
          </View>
        </View>

        <View>
          <Label style={{ marginBottom: 8 }}>I am a</Label>
          <View
            style={{ flexDirection: 'row', gap: 12 }}
            accessibilityRole="radiogroup"
          >
            {[
              { g: 'boy', label: 'Boy', face: 'lion' },
              { g: 'girl', label: 'Girl', face: 'cat' },
            ].map(o => {
              // {[{ g: 'boy', label: 'Boy', face: 'lion' }, { g: 'girl', label: 'Girl', face: 'cat' }, { g: 'other', label: 'Other', face: 'frog' }].map(o => {
              const on = gender === o.g;
              return (
                <Pressable
                  key={o.g}
                  onPress={() => pickGender(o.g)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={o.label}
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    gap: 6,
                    paddingVertical: 14,
                    borderRadius: 24,
                    borderWidth: on ? 2.5 : 1.5,
                    borderColor: on ? palette.sky : palette.line,
                    backgroundColor: on ? palette.skySoft : palette.card,
                  }}
                >
                  <AnimalFace kind={o.face} size={58} />
                  <Title style={{ fontSize: 17 }}>{o.label}</Title>
                </Pressable>
              );
            })}
          </View>
        </View>
        {errorMessage ? <InlineError message={errorMessage} /> : null}
      </ScrollView>
      <View style={{ position: 'absolute', left: 24, right: 24, bottom: 36 }}>
        <KZButton
          title="Continue"
          icon="arrow"
          onPress={handleNextPress}
          loading={saving}
        />
      </View>
    </View>
  );
};

export default ProfileScreen;
