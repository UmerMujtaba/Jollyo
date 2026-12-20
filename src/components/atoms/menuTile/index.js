import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, Label, Title } from '../../kz';
import { palette } from '../../../theme';

const TINTS = [palette.skySoft, palette.mintSoft, palette.sunSoft, palette.coralSoft, palette.purpleSoft];

// Parent-zone row (design .mrow): tinted icon tile, label, optional tag, chevron.
export const MenuItemTile = ({ icon = 'settings', title, subHeading, onPress, isDisabled, index = 0, danger, tag }) => (
  <Pressable
    onPress={onPress}
    disabled={isDisabled}
    accessibilityRole="button"
    accessibilityLabel={title}
    accessibilityHint={subHeading}
    style={({ pressed }) => [styles.row, isDisabled && { opacity: 0.5 }, pressed && { backgroundColor: palette.sunken }]}>
    <View style={[styles.badge, { backgroundColor: danger ? palette.oopsSoft : TINTS[index % TINTS.length] }]}>
      <Icon name={icon} size={22} color={danger ? palette.oopsStrong : palette.ink} />
    </View>
    <Title style={[styles.title, danger && { color: palette.oopsStrong }]}>{title}</Title>
    {tag ? <View style={styles.tag}><Label style={{ fontSize: 13 }}>{tag}</Label></View> : null}
    {danger ? null : <Icon name="chev" size={22} color={palette.inkMuted} />}
  </Pressable>
);
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 68, paddingHorizontal: 16, backgroundColor: palette.card, borderRadius: 22, borderWidth: 1, borderColor: '#EFE6D8', marginBottom: 12 },
  badge: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontFamily: 'Nunito-Bold', fontSize: 17, lineHeight: 22 },
  tag: { height: 28, paddingHorizontal: 12, borderRadius: 999, backgroundColor: palette.sun, alignItems: 'center', justifyContent: 'center' },
});
