import React from 'react';
import { Text, View } from 'react-native';
import { palette } from '../../theme';
import { ShapeArt } from './ShapeArt';

// Drawn pictures for the Speak boards, in the app's palette (no downloads).
const TINTS = [
  { soft: palette.skySoft, fill: palette.sky },
  { soft: palette.sunSoft, fill: palette.sun },
  { soft: palette.coralSoft, fill: palette.coral },
  { soft: palette.mintSoft, fill: palette.mint },
  { soft: palette.purpleSoft, fill: palette.purple },
];
export const tintFor = i => TINTS[((i % TINTS.length) + TINTS.length) % TINTS.length];

// "Aa": big ink capital + white small letter, like the letter card.
export const LetterArt = ({ letter, size = 120 }) => (
  <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
    <Text style={{ fontFamily: 'Baloo2-ExtraBold', fontSize: size * 0.62, lineHeight: size * 0.74, color: palette.ink }}>{letter.toUpperCase()}</Text>
    <Text style={{ fontFamily: 'Baloo2-ExtraBold', fontSize: size * 0.46, lineHeight: size * 0.6, color: '#fff', marginLeft: 2 }}>{letter.toLowerCase()}</Text>
  </View>
);

// Number + that many dots to count.
export const NumberArt = ({ n, size = 120, dot = palette.ink }) => {
  const count = Number(n) || 0;
  const d = count > 5 ? size * 0.11 : size * 0.13;
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontFamily: 'Baloo2-ExtraBold', fontSize: size * 0.46, lineHeight: size * 0.54, color: palette.ink }}>{n}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: d * 5 + d * 0.35 * 4 + 1, gap: d * 0.35 }}>
        {Array.from({ length: Math.min(count, 10) }).map((_, i) => (
          <View key={i} style={{ width: d, height: d, borderRadius: d / 2, backgroundColor: dot, borderWidth: 2, borderColor: '#fff' }} />
        ))}
      </View>
    </View>
  );
};

export const ShapeWordArt = ({ name, size = 100 }) => <ShapeArt name={String(name).toLowerCase()} size={size} />;
