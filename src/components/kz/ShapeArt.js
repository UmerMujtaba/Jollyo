import React from 'react';
import Svg, { Circle, Ellipse, Path, Rect, SvgXml } from 'react-native-svg';
import { SHAPE_SVG } from './LearnPictures';
import { palette } from '../../theme';

// Chunky, friendly shapes for the Shapes quiz (100×100 units), each with a darker "edge".
const poly = (n, r, rot = -90) => {
  const pts = [];
  for (let i = 0; i < n; i += 1) {
    const a = ((rot + (360 / n) * i) * Math.PI) / 180;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)} ${(52 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')}Z`;
};
const star = () => {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 ? 19 : 42;
    const a = ((-90 + 36 * i) * Math.PI) / 180;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)} ${(54 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')}Z`;
};
const LOOK = {
  circle: [palette.coral, '#E35B5B'],
  square: [palette.sun, palette.sunEdge],
  rectangle: [palette.sky, '#2F86E0'],
  triangle: [palette.mint, '#38B383'],
  oval: [palette.purple, '#8767EE'],
  star: [palette.sun, palette.sunEdge],
  heart: [palette.coral, '#E35B5B'],
  diamond: [palette.sky, '#2F86E0'],
  pentagon: [palette.oops, '#EE8636'],
  hexagon: [palette.mint, '#38B383'],
};

export const ShapeArt = ({ name, size = 90 }) => {
  // Glossy shapes with a friendly face (tools/art2.py); the flat version below is the fallback.
  const xml = SHAPE_SVG[String(name || '').toLowerCase()];
  if (xml) return <SvgXml xml={xml} width={size} height={size} accessibilityLabel={name} />;
  const [fill, edge] = LOOK[name] || [palette.sky, '#2F86E0'];
  const p = { fill, stroke: edge, strokeWidth: 5, strokeLinejoin: 'round' };
  let el;
  switch (name) {
    case 'circle': el = <Circle cx={50} cy={52} r={38} {...p} />; break;
    case 'square': el = <Rect x={14} y={16} width={72} height={72} rx={10} {...p} />; break;
    case 'rectangle': el = <Rect x={6} y={28} width={88} height={50} rx={9} {...p} />; break;
    case 'triangle': el = <Path d="M50 12 L90 86 L10 86Z" {...p} />; break;
    case 'oval': el = <Ellipse cx={50} cy={52} rx={44} ry={28} {...p} />; break;
    case 'star': el = <Path d={star()} {...p} />; break;
    case 'heart': el = <Path d="M50 88 C18 66 8 50 10 34 C12 18 32 12 50 30 C68 12 88 18 90 34 C92 50 82 66 50 88Z" {...p} />; break;
    case 'diamond': el = <Path d="M50 8 L86 52 L50 96 L14 52Z" {...p} />; break;
    case 'pentagon': el = <Path d={poly(5, 42)} {...p} />; break;
    case 'hexagon': el = <Path d={poly(6, 42, 0)} {...p} />; break;
    default: el = <Circle cx={50} cy={52} r={38} {...p} />;
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel={name}>
      {el}
    </Svg>
  );
};
export default ShapeArt;
