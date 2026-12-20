import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Strings } from '../../../constants/strings';
import { styles } from './styles';
import { InputField } from '../../molecules';
import { Icon } from '../../kz/Icon';
import { palette } from '../../../theme';

export const EyeToggle = ({ shown, onPress }) => (
  <Pressable onPress={onPress} hitSlop={10} accessibilityRole="button" accessibilityLabel={shown ? 'Hide password' : 'Show password'} style={styles.eye}>
    <Icon name={shown ? 'eyeOff' : 'eye'} size={22} color={palette.inkMuted} />
  </Pressable>
);

// Email + password pair, as in the Log in / Sign up designs.
export const InputFieldContainer = ({
  headingOne, headingTwo, EmailValue, PasswordValue, onEmailChangeText, onPasswordChangeText,
  emailAutCapitalize, passwordAutoCapitalize, inputEmailText, inputPasswordText,
  emailPlaceholder = 'you@email.com', passwordPlaceholder = 'Your password',
  onEmailSubmitEditing, onPasswordSubmitEditing, emailReturnKeyType, PasswordReturnKeyType, children,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View style={styles.container}>
      <InputField
        heading={headingOne}
        icon="mail"
        placeholder={emailPlaceholder}
        keyboardType={Strings.emailType}
        autoCapitalize={emailAutCapitalize || 'none'}
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        value={EmailValue}
        onChangeText={onEmailChangeText}
        returnKeyType={emailReturnKeyType || 'next'}
        onSubmitEditing={onEmailSubmitEditing}
        inputText={inputEmailText}
      />
      <InputField
        heading={headingTwo}
        icon="lock"
        placeholder={passwordPlaceholder}
        autoCapitalize={passwordAutoCapitalize || 'none'}
        autoCorrect={false}
        secureTextEntry={!showPassword}
        value={PasswordValue}
        onChangeText={onPasswordChangeText}
        returnKeyType={PasswordReturnKeyType || 'done'}
        onSubmitEditing={onPasswordSubmitEditing}
        inputText={inputPasswordText}
        right={<EyeToggle shown={showPassword} onPress={() => setShowPassword(v => !v)} />}
      />
      {children}
    </View>
  );
};
