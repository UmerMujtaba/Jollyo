import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { palette } from '../../theme';
import { AnimalFace } from './Illustrations';

const TINT = { animals: palette.mint, numbers: palette.sun, shapes: palette.coral, quizzes: palette.purple, puzzles: palette.sky };
export const stickerTint = key => TINT[String(key || '').split('-')[0]] || palette.sun;

const W = '#fff';
const Glyph = ({ cat, n }) => {
  if (cat === 'numbers') {
    return <SvgText x={50} y={70} textAnchor="middle" fontFamily="Baloo2-ExtraBold" fontSize={58} fill={W} stroke={palette.sunEdge} strokeWidth={1.5}>{String(n)}</SvgText>;
  }
  if (cat === 'shapes') {
    switch (n) {
      case 1: return <Circle cx={50} cy={52} r={22} fill={W} />;
      case 2: return <Rect x={29} y={31} width={42} height={42} rx={10} fill={W} />;
      case 3: return <Path d="M50 76 C20 56 24 30 40 30 C46 30 50 36 50 40 C50 36 54 30 60 30 C76 30 80 56 50 76Z" fill={W} />;
      case 4: return <Path d="M50 26 L76 72 H24Z" fill={W} stroke={W} strokeWidth={6} strokeLinejoin="round" />;
      default: return <Path d="M50 24 L74 52 L50 80 L26 52Z" fill={W} stroke={W} strokeWidth={4} strokeLinejoin="round" />;
    }
  }
  if (cat === 'quizzes') {
    switch (n) {
      case 1: return <Path d="M50 24l8.2 16.6 18.3 2.7-13.2 12.9 3.1 18.2L50 65.8 33.6 74.4l3.1-18.2-13.2-12.9 18.3-2.7z" fill={W} strokeLinejoin="round" />;
      case 2: return <G><Path d="M50 38 C38 30 24 38 26 54 C28 70 40 80 50 74 C60 80 72 70 74 54 C76 38 62 30 50 38Z" fill={W} /><Path d="M50 38 C50 30 54 24 60 22" stroke={W} strokeWidth={4} fill="none" strokeLinecap="round" /></G>;
      case 3: return <G fill={W}><Path d="M34 28 H66 V44 C66 56 58 62 50 62 C42 62 34 56 34 44Z" /><Rect x={46} y={60} width={8} height={10} /><Rect x={36} y={70} width={28} height={8} rx={3} /><Path d="M34 32 H24 C24 44 30 48 36 48 M66 32 H76 C76 44 70 48 64 48" stroke={W} strokeWidth={4} fill="none" /></G>;
      case 4: return <Path d="M60 24 A28 28 0 1 0 74 66 A22 22 0 1 1 60 24Z" fill={W} />;
      default: return <Path d="M24 70 L28 36 L40 50 L50 28 L60 50 L72 36 L76 70Z" fill={W} stroke={W} strokeWidth={4} strokeLinejoin="round" />;
    }
  }
  if (cat === 'puzzles') {
    switch (n) {
      case 1: return <G fill={W}><Path d="M50 22 C62 32 64 50 60 66 H40 C36 50 38 32 50 22Z" /><Path d="M40 56 L30 70 H42Z M60 56 L70 70 H58Z" /><Circle cx={50} cy={44} r={5} fill={palette.sky} /></G>;
      case 2: return <G fill="none" strokeLinecap="round" strokeWidth={6}><Path d="M24 66 A26 26 0 0 1 76 66" stroke={W} /><Path d="M33 66 A17 17 0 0 1 67 66" stroke={palette.sun} /><Path d="M42 66 A8 8 0 0 1 58 66" stroke={palette.coral} /></G>;
      case 3: return <Path d="M56 22 L32 56 H48 L42 80 L68 44 H52Z" fill={W} strokeLinejoin="round" />;
      case 4: return <G>{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <Ellipse key={a} cx={50} cy={32} rx={7} ry={12} fill={W} transform={`rotate(${a} 50 52)`} />)}<Circle cx={50} cy={52} r={11} fill={palette.sunEdge} /></G>;
      default: return <G><Path d="M50 22 L72 46 L50 70 L28 46Z" fill={W} /><Path d="M50 70 C46 76 54 80 48 86" stroke={W} strokeWidth={3} fill="none" /><Path d="M50 22 V70 M28 46 H72" stroke={palette.sky} strokeWidth={2} /></G>;
    }
  }
  return null;
};

const ANIMAL = ['lion', 'cat', 'frog', 'elephant', 'bear'];

/** A sticker as drawn in the design: tinted disc, glossy highlight, white glyph or animal face. */
export const StickerArt = ({ stickerKey, size = 84, border = true, locked = false }) => {
  const [cat, num] = String(stickerKey || '').split('-');
  const n = Number(num) || 1;
  const tint = TINT[cat] || palette.sun;
  const inner = border ? size - 10 : size;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: border ? '#fff' : 'transparent', alignItems: 'center', justifyContent: 'center', elevation: border ? 3 : 0, shadowColor: palette.ink, shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } }}>
      <Svg width={inner} height={inner} viewBox="0 0 100 100">
        <Circle cx={50} cy={50} r={50} fill={locked ? palette.sunken : tint} />
        {cat === 'animals' ? null : <Glyph cat={cat} n={n} />}
        <Ellipse cx={30} cy={22} rx={16} ry={8} fill="#fff" opacity={0.45} transform="rotate(-30 30 22)" />
      </Svg>
      {cat === 'animals' ? (
        <View style={{ position: 'absolute' }} pointerEvents="none"><AnimalFace kind={ANIMAL[(n - 1) % 5]} size={inner * 0.66} /></View>
      ) : null}
    </View>
  );
};
export default StickerArt;
