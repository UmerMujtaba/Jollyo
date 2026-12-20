import { fontFamily, palette } from '../../../theme';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import FastImage from 'react-native-fast-image';

import { ScreenNames, Strings } from '../../../constants/strings';
import {
  navigate,
  navigateReset,
} from '../../../navigationHandler/navigationRef';
import { styles } from './styles';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

import { setNewUser, setUserData } from '../../../redux/slices/userDataSlice';
import { getUserProfile } from '../../../services/firebase/db';
import { useDispatch } from 'react-redux';
import {
  AuthPrompt,
  HeadingText,
  TouchableButton,
} from '../../../components/atoms';
import { InputFieldContainer } from '../../../components/organisms';
import { signInWithEmail } from '../../../helper';
import { useKeyboard } from '../../../hooks';
import { Platform } from 'react-native';
const isIOS = Platform.OS === 'ios';
import { InlineError } from '../../../components/kz';

const LoginScreen = () => {
  const keyboardStatus = useKeyboard();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  const goToRegister = () => {
    navigate(ScreenNames.registerationScreen);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in both fields.');
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      await signInWithEmail(email, password);
      console.log('User logged in successfully!');

      const user = auth().currentUser;
      if (!user) {
        setError('Please log in again.');
        return;
      }
      // Read the parent's own document (no collection query, works with locked-down rules).
      let profile = null;
      try {
        profile = await getUserProfile(user.uid);
      } catch (e) {
        profile = null; // offline: cached profile in redux-persist still works
      }
      dispatch(setNewUser(false));
      if (profile && profile.username) {
        dispatch(setUserData({ username: profile.username, gender: profile.gender, age: profile.age, avatar: profile.avatar }));
        navigateReset('BottomStack', { screen: ScreenNames.homeScreen });
      } else {
        // Account exists but the child profile was never finished.
        navigateReset(ScreenNames.profile);
      }
    } catch (error) {
      console.error('Login failed', error);
      const code = error?.code || '';
      setError(
        code.includes('network')
          ? 'No internet connection. Please try again.'
          : code.includes('too-many-requests')
          ? 'Too many tries. Please wait a minute and try again.'
          : 'That email or password is not right. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async () => {
    if (!email) {
      setNotice(null);
      setError('Type your email first, then tap Forgot password.');
      return;
    }
    try {
      await auth().sendPasswordResetEmail(email.trim());
      setError(null);
      setNotice('We sent a reset link to ' + email.trim() + '.');
    } catch (e) {
      setNotice(null);
      setError(String(e?.code || '').includes('network') ? 'No internet connection. Please try again.' : 'We could not send a reset link to that email.');
    }
  };

  return (
    <KeyboardAvoidingView behavior={isIOS ? 'padding' : undefined} style={[styles.container, { backgroundColor: palette.page }]}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" bounces={false}>
        <HeadingText title="Welcome back!" sub="Grown-ups, log in here." pose="wave" tint={palette.skySoft} accent={palette.sky} />
        <InputFieldContainer
          headingOne={Strings.email}
          headingTwo={Strings.password}
          EmailValue={email}
          onEmailChangeText={t => { setEmail(t); setError(null); }}
          PasswordValue={password}
          onPasswordChangeText={t => { setPassword(t); setError(null); }}
          passwordPlaceholder="Your password"
          onPasswordSubmitEditing={handleLogin}
        >
          <Pressable onPress={forgotPassword} hitSlop={10} accessibilityRole="link" style={{ alignSelf: 'flex-end' }}>
            <Text style={{ fontFamily: fontFamily.bodyHeavy, fontSize: 15, lineHeight: 24, color: palette.skyStrong }}>Forgot password?</Text>
          </Pressable>
          {error ? <InlineError message={error} /> : null}
          {notice ? <Text style={{ fontFamily: fontFamily.bodyBold, fontSize: 15, color: palette.mintStrong }}>{notice}</Text> : null}
        </InputFieldContainer>
        <View style={{ flex: 1, minHeight: 24 }} />
        <View style={{ paddingHorizontal: 24, paddingBottom: 40, gap: 20, alignItems: 'center' }}>
          <TouchableButton title="Log In" onPress={handleLogin} loading={loading} btnPropStyle={{ width: '100%' }} />
          <AuthPrompt title="New to Kiddu Island? " buttonText="Sign up" onPress={goToRegister} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default LoginScreen;
