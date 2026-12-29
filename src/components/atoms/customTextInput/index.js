import React, { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { fontFamily, palette } from '../../../theme';
import { Icon } from '../../kz/Icon';

// Field from the design (.fld): 62px, radius 20, hairline border, leading icon,
// sky border + soft ring on focus, optional trailing control (eye toggle).
export const CustomTextInput = forwardRef(({ style, inputText, placeholder, icon, right, onFocus, onBlur, ...rest }, ref) => {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.ring, focused && styles.ringOn]}>
      <View style={[styles.box, focused && styles.focused, style]}>
        {icon ? <Icon name={icon} size={24} color={palette.inkMuted} /> : null}
        <TextInput
          ref={ref}
          placeholder={placeholder}
          accessibilityLabel={placeholder}
          placeholderTextColor={palette.inkMuted}
          onFocus={e => { setFocused(true); onFocus && onFocus(e); }}
          onBlur={e => { setFocused(false); onBlur && onBlur(e); }}
          style={[styles.input, inputText]}
          maxFontSizeMultiplier={1.3}
          {...rest}
        />
        {right || null}
      </View>
    </View>
  );
});
const styles = StyleSheet.create({
  ring: { borderRadius: 24, padding: 4, margin: -4 },
  ringOn: {}, // focus shows as the sky border only (no blue shade behind the field)
  box: { height: 62, borderRadius: 20, backgroundColor: palette.card, borderWidth: 1.5, borderColor: palette.line, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18 },
  focused: { borderColor: palette.sky },
  input: { flex: 1, minWidth: 0, fontFamily: fontFamily.bodyBold, fontSize: 18, color: palette.ink, paddingVertical: 0 },
});
