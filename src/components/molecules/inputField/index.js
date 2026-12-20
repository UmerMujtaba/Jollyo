import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';
import { CustomTextInput } from '../../atoms';

// Label (.flab) + field (.fld). Unknown props pass straight to the TextInput.
export const InputField = ({ heading, inputText, icon, right, style, ...inputProps }) => (
  <View style={[styles.container, style]}>
    {heading ? <Text style={styles.heading}>{heading}</Text> : null}
    <CustomTextInput icon={icon} right={right} inputText={inputText} {...inputProps} />
  </View>
);
