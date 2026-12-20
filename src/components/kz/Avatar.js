import React from 'react';
import { View } from 'react-native';
import { AnimalFace } from './Illustrations';
import { palette } from '../../theme';

// Buddy avatars from the design: animal faces on soft tinted circles.
// Only the key (e.g. 'lion') is stored, locally and in Firestore.
export const AVATARS = [
  { key: 'bear', label: 'Bear', bg: palette.mintSoft },
  { key: 'cat', label: 'Cat', bg: palette.sunSoft },
  { key: 'bunny', label: 'Bunny', bg: palette.coralSoft },
  { key: 'lion', label: 'Lion', bg: palette.skySoft },
  { key: 'frog', label: 'Frog', bg: palette.purpleSoft },
];
const BY_KEY = Object.fromEntries(AVATARS.map(a => [a.key, a]));
export const defaultAvatarFor = gender => (gender === 'girl' ? 'cat' : gender === 'boy' ? 'lion' : gender ? 'frog' : 'bear');
export const resolveAvatar = (avatar, gender) => (BY_KEY[avatar] ? avatar : defaultAvatarFor(gender));

export const Avatar = ({ avatar, gender, size = 56, selected = false, border = true, style }) => {
  const a = BY_KEY[resolveAvatar(avatar, gender)];
  return (
    <View
      accessibilityLabel={`${a.label} avatar`}
      style={[{
        width: size, height: size, borderRadius: size / 2, backgroundColor: a.bg,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: border ? Math.max(2, size / 18) : 0, borderColor: '#fff',
        shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, elevation: 3,
      }, selected && { borderColor: '#fff', outlineWidth: 4, outlineColor: palette.sky }, style]}
    >
      <AnimalFace kind={a.key} size={size * 0.86} />
    </View>
  );
};
export default Avatar;
