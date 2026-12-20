import React from 'react';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { palette } from '../../theme';

// Flat storybook illustrations from the KidduZone design (vector, scale to any size).
const F = 'Baloo2-ExtraBold';

export const LettersArt = ({ size = 84 }) => (
  <Svg width={size} height={size} viewBox="0 0 80 80">
    <G transform="rotate(-8 24 42)">
      <Rect x={4} y={22} width={40} height={40} rx={12} fill="#fff" />
      <SvgText x={24} y={54} textAnchor="middle" fontFamily={F} fontSize={32} fill={palette.ink}>A</SvgText>
    </G>
    <G transform="rotate(8 56 30)">
      <Rect x={36} y={10} width={40} height={40} rx={12} fill={palette.sun} />
      <SvgText x={56} y={42} textAnchor="middle" fontFamily={F} fontSize={30} fill={palette.ink}>b</SvgText>
    </G>
  </Svg>
);

export const NumbersArt = ({ size = 80 }) => (
  <Svg width={size} height={size} viewBox="0 0 80 80">
    <Circle cx={24} cy={44} r={20} fill="#fff" />
    <SvgText x={24} y={56} textAnchor="middle" fontFamily={F} fontSize={32} fill={palette.ink}>1</SvgText>
    <Circle cx={56} cy={30} r={20} fill={palette.sky} />
    <SvgText x={56} y={42} textAnchor="middle" fontFamily={F} fontSize={30} fill={palette.ink}>2</SvgText>
    <Circle cx={52} cy={62} r={14} fill={palette.coral} />
    <SvgText x={52} y={71} textAnchor="middle" fontFamily={F} fontSize={22} fill={palette.ink}>3</SvgText>
  </Svg>
);

export const ShapesArt = ({ size = 64 }) => (
  <Svg width={size} height={size} viewBox="0 0 72 72">
    <Circle cx={22} cy={24} r={16} fill={palette.coral} />
    <Path d="M22 8 A16 16 0 0 1 22 40 A10 16 0 0 0 22 8Z" fill="#E35B5B" opacity={0.5} />
    <Rect x={38} y={8} width={28} height={28} rx={8} fill={palette.sun} />
    <Rect x={52} y={8} width={14} height={28} rx={6} fill={palette.sunEdge} opacity={0.5} />
    <Path d="M36 40 L54 68 H18Z" fill={palette.sky} stroke={palette.sky} strokeWidth={6} strokeLinejoin="round" />
    <Path d="M36 40 L54 68 H36Z" fill="#2F86E0" opacity={0.6} />
  </Svg>
);

export const AppleArt = ({ size = 96 }) => (
  <Svg width={size} height={size} viewBox="0 0 100 100">
    <Path d="M50 30 C30 14 8 30 14 58 C20 86 40 94 50 86 C60 94 80 86 86 58 C92 30 70 14 50 30Z" fill="#FF6B6B" />
    <Path d="M50 30 C70 14 92 30 86 58 C80 86 60 94 50 86 C58 70 60 48 50 30Z" fill="#E85454" />
    <Path d="M50 30 C50 20 54 12 60 8" stroke="#7A4A2A" strokeWidth={5} fill="none" strokeLinecap="round" />
    <Path d="M54 18 C64 6 80 10 82 18 C72 25 60 23 54 18Z" fill={palette.mint} />
    <Ellipse cx={30} cy={46} rx={6} ry={11} fill="#fff" opacity={0.55} transform="rotate(20 30 46)" />
  </Svg>
);

export const TrophyArt = ({ size = 72 }) => (
  <Svg width={size} height={size} viewBox="0 0 72 72">
    <Path d="M18 14 H8 a10 10 0 0 0 12 16 M54 14 h10 a10 10 0 0 1-12 16" stroke={palette.sunEdge} strokeWidth={5} fill="none" />
    <Path d="M18 8 H54 V26 a18 18 0 0 1-36 0Z" fill={palette.sun} />
    <Path d="M38 8 H54 V26 a18 18 0 0 1-16 18Z" fill={palette.sunEdge} opacity={0.55} />
    <Rect x={31} y={42} width={10} height={12} fill={palette.sunEdge} />
    <Rect x={20} y={54} width={32} height={10} rx={4} fill="#7A4A2A" />
    <Path d="M28 18 l3 6 6 .8-4.4 4.2 1 6-5.6-3-5.6 3 1-6L19 24.8l6-.8z" fill="#fff" opacity={0.85} />
  </Svg>
);

export const StarArt = ({ size = 40, color = palette.sun, edge = palette.sunEdge, face = false }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9z" fill={color} stroke={edge} strokeWidth={1.4} strokeLinejoin="round" />
    {face ? (
      <G>
        <Circle cx={9.6} cy={12.2} r={1} fill={palette.ink} />
        <Circle cx={14.4} cy={12.2} r={1} fill={palette.ink} />
        <Path d="M10.4 14.3 Q12 15.6 13.6 14.3" stroke={palette.ink} strokeWidth={0.9} fill="none" strokeLinecap="round" />
      </G>
    ) : null}
  </Svg>
);

const ANIMALS = {
  lion: '#FFC94D', elephant: '#A9BCDB', cat: '#FFD84D', bunny: '#F6EEE6', frog: '#5ED3A5', bear: '#C98A4B',
};
export const AnimalFace = ({ kind = 'cat', size = 64, color }) => {
  const col = color || ANIMALS[kind] || palette.sun;
  const eyeY = kind === 'frog' ? 24 : 50;
  const id = `af-${kind}`;
  const mane = kind === 'lion'
    ? Array.from({ length: 12 }, (_, a) => (
      <Circle key={a} cx={50 + 38 * Math.cos((a / 12) * 2 * Math.PI)} cy={56 + 38 * Math.sin((a / 12) * 2 * Math.PI)} r={15} fill="#F09A3E" />
    ))
    : null;
  return (
    <Svg width={size} height={size} viewBox="-14 -16 128 128">
      <Defs>
        <RadialGradient id={id} cx="35%" cy="30%" r="80%">
          <Stop offset="0" stopColor="#fff" stopOpacity={0.45} />
          <Stop offset="0.6" stopColor="#fff" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      {kind === 'cat' ? <Path d="M14 30 L20 4 L40 20Z M86 30 L80 4 L60 20Z" fill={col} /> : null}
      {kind === 'bear' ? <G><Circle cx={22} cy={22} r={14} fill={col} /><Circle cx={78} cy={22} r={14} fill={col} /></G> : null}
      {kind === 'bunny' ? <G><Rect x={26} y={-14} width={16} height={44} rx={8} fill={col} /><Rect x={58} y={-14} width={16} height={44} rx={8} fill={col} /><Rect x={31} y={-8} width={6} height={30} rx={3} fill="#FF9D9D" /><Rect x={63} y={-8} width={6} height={30} rx={3} fill="#FF9D9D" /></G> : null}
      {kind === 'frog' ? <G><Circle cx={30} cy={24} r={15} fill={col} /><Circle cx={70} cy={24} r={15} fill={col} /></G> : null}
      {kind === 'elephant' ? <G><Ellipse cx={12} cy={52} rx={20} ry={26} fill="#8FA6C9" /><Ellipse cx={88} cy={52} rx={20} ry={26} fill="#8FA6C9" /></G> : null}
      {mane}
      <Circle cx={50} cy={56} r={38} fill={col} />
      <Circle cx={50} cy={56} r={38} fill={`url(#${id})`} />
      <Circle cx={38} cy={eyeY} r={5.5} fill={palette.ink} />
      <Circle cx={62} cy={eyeY} r={5.5} fill={palette.ink} />
      <Circle cx={40} cy={eyeY - 2} r={2} fill="#fff" />
      <Circle cx={64} cy={eyeY - 2} r={2} fill="#fff" />
      {['cat', 'bunny', 'bear', 'lion'].includes(kind) ? <G><Ellipse cx={50} cy={66} rx={14} ry={10} fill="#fff" opacity={0.7} /><Path d="M45 61 h10 l-5 5z" fill={palette.ink} /></G> : null}
      {kind === 'elephant' ? <Path d="M50 60 C50 80 44 90 36 92" stroke="#A9BCDB" strokeWidth={12} fill="none" strokeLinecap="round" /> : null}
      {kind === 'frog' ? <Path d="M30 62 Q50 80 70 62" stroke={palette.ink} strokeWidth={4} fill="none" strokeLinecap="round" /> : null}
      {kind !== 'elephant' && kind !== 'frog' ? <Path d="M42 70 Q50 78 58 70" stroke={palette.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : null}
      <Ellipse cx={26} cy={66} rx={7} ry={4.5} fill="#FF8C8C" opacity={0.65} />
      <Ellipse cx={74} cy={66} rx={7} ry={4.5} fill="#FF8C8C" opacity={0.65} />
    </Svg>
  );
};

export const CarArt = ({ size = 84 }) => (
  <Svg width={size} height={size * 0.75} viewBox="0 0 80 60">
    <Path d="M8 38 L16 18 H50 L62 32 H70 a6 6 0 0 1 6 6 V46 H4 V44 a6 6 0 0 1 4-6Z" fill={palette.coral} />
    <Path d="M4 42 H76 V46 H4Z" fill="#E35B5B" />
    <Rect x={20} y={22} width={12} height={11} rx={3} fill={palette.skySoft} />
    <Rect x={36} y={22} width={12} height={11} rx={3} fill={palette.skySoft} />
    <Circle cx={20} cy={48} r={9} fill={palette.ink} /><Circle cx={20} cy={48} r={4} fill="#9AA3B5" />
    <Circle cx={60} cy={48} r={9} fill={palette.ink} /><Circle cx={60} cy={48} r={4} fill="#9AA3B5" />
  </Svg>
);

export const PaletteArt = ({ size = 70 }) => (
  <Svg width={size} height={size} viewBox="0 0 72 72">
    <Path d="M36 6 C14 6 4 22 6 38 C8 54 22 64 34 64 C40 64 40 58 37 54 C34 50 36 46 42 46 H52 C62 46 68 38 66 28 C63 14 52 6 36 6Z" fill="#fff" stroke={palette.line} strokeWidth={3} />
    <Circle cx={22} cy={26} r={6} fill={palette.coral} />
    <Circle cx={36} cy={18} r={6} fill={palette.sun} />
    <Circle cx={52} cy={24} r={6} fill={palette.mint} />
    <Circle cx={20} cy={44} r={6} fill={palette.sky} />
  </Svg>
);

export const NotesArt = ({ size = 64 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64">
    <Path d="M22 46 V14 L52 8 V40" stroke={palette.ink} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <Path d="M22 20 L52 14" stroke={palette.ink} strokeWidth={5} />
    <Ellipse cx={16} cy={46} rx={9} ry={7} fill={palette.ink} />
    <Ellipse cx={46} cy={40} rx={9} ry={7} fill={palette.ink} />
  </Svg>
);

// Picks the design illustration for a subject name.
export const SubjectArt = ({ subject, size = 80 }) => {
  switch (String(subject).toLowerCase()) {
    case 'alphabets': return <LettersArt size={size} />;
    case 'numbers': return <NumbersArt size={size} />;
    case 'maths': return <NumbersArt size={size} />;
    case 'shapes': return <ShapesArt size={size * 0.85} />;
    case 'animals': return <AnimalFace kind="frog" size={size} />;
    case 'vehicles': return <CarArt size={size} />;
    case 'colors': return <PaletteArt size={size * 0.85} />;
    case 'poems': return <NotesArt size={size * 0.8} />;
    default: return <AnimalFace kind="frog" size={size} />;
  }
};
