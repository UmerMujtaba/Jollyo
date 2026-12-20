import { fontFamily, palette } from '../../../theme';
import auth from '@react-native-firebase/auth';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { AuthPrompt, HeadingText, TouchableButton } from '../../../components/atoms';
import { ScreenNames, Strings } from '../../../constants/strings';
import { navigate, navigateReset } from '../../../navigationHandler/navigationRef';
import { setNewUser } from '../../../redux/slices/userDataSlice';
import { styles } from './styles';
import { EyeToggle, InputFieldContainer } from '../../../components/organisms/inputFieldContainer';
import { InputField } from '../../../components/molecules';
import { signUpWithEmail } from '../../../helper';
import { saveUserProfile } from '../../../services/firebase/db';
import { Icon, InlineError } from '../../../components/kz';

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const friendlyAuthError = code =>
  code.includes('email-already-in-use') ? 'That email already has an account. Try logging in.'
  : code.includes('weak-password') ? 'Please pick a stronger password (8+ characters).'
  : code.includes('invalid-email') ? 'Please enter a valid email address.'
  : code.includes('network') ? 'No internet connection. Please try again.'
  : 'Could not create the account. Please try again.';

const SignUpScreen = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const mail = email.trim();
    if (!mail || !password || !confirmPassword) return setError('Please fill in all fields.');
    if (!EMAIL_RE.test(mail)) return setError('Please enter a valid email address.');
    if (password.length < 8) return setError('Password must be at least 8 characters.');
    if (password !== confirmPassword) return setError('Passwords do not match.');
    setError(null);
    setLoading(true);
    try {
      await signUpWithEmail(mail, password);
      const user = auth().currentUser;
      if (!user) return setError('Please try again.');
      try { await saveUserProfile({ email: mail }, user.uid); } catch (e) { /* queued/offline: profile step saves again */ }
      dispatch(setNewUser(true));
      navigateReset(ScreenNames.profile);
    } catch (e) {
      setError(friendlyAuthError(String(e?.code || '')));
    } finally {
      setLoading(false);
    }
  };

  const clear = set => t => { set(t); setError(null); };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.container, { backgroundColor: palette.page }]}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" bounces={false}>
        <HeadingText title="Let's begin!" sub="A grown-up sets this up." pose="cheer" tint={palette.mintSoft} accent={palette.mint} />
        <InputFieldContainer
          headingOne={Strings.email}
          headingTwo={Strings.password}
          EmailValue={email}
          onEmailChangeText={clear(setEmail)}
          PasswordValue={password}
          onPasswordChangeText={clear(setPassword)}
          passwordPlaceholder="At least 8 characters"
        >
          <InputField
            heading={Strings.confirmPassword}
            icon="lock"
            placeholder="Type it again"
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={!showConfirm}
            value={confirmPassword}
            onChangeText={clear(setConfirmPassword)}
            returnKeyType="done"
            onSubmitEditing={handleRegister}
            right={<EyeToggle shown={showConfirm} onPress={() => setShowConfirm(v => !v)} />}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name="shield" size={20} color={palette.inkMuted} />
            <Text style={{ flex: 1, fontFamily: fontFamily.bodyHeavy, fontSize: 14, lineHeight: 18, color: palette.inkMuted }}>
              Kid-safe: ads are never personalised.
            </Text>
          </View>
          {error ? <InlineError message={error} /> : null}
        </InputFieldContainer>
        <View style={{ flex: 1, minHeight: 24 }} />
        <View style={{ paddingHorizontal: 24, paddingBottom: 40, gap: 20, alignItems: 'center' }}>
          <TouchableButton title="Create Account" onPress={handleRegister} loading={loading} btnPropStyle={{ width: '100%' }} />
          <AuthPrompt title={Strings.alreadyHaveAnAccount} buttonText="Log in" onPress={() => navigate(ScreenNames.loginScreen)} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;
