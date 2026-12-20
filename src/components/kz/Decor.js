import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { palette } from '../../theme';

// Soft circles + sparkles behind every tinted hero in the design (390-wide units).
export const HeroDecor = ({ width, height = 260, accent = palette.sky }) => (
  <Svg width={width} height={height} viewBox={`0 0 390 ${height}`} preserveAspectRatio="xMidYMin slice" style={StyleSheet.absoluteFill} pointerEvents="none">
    <Circle cx={330} cy={60} r={120} fill={accent} opacity={0.18} />
    <Circle cx={40} cy={height - 80} r={90} fill={accent} opacity={0.13} />
    <Circle cx={70} cy={110} r={8} fill="#fff" opacity={0.8} />
    <Circle cx={300} cy={height - 120} r={6} fill="#fff" opacity={0.8} />
    <Circle cx={360} cy={height - 60} r={12} fill="#fff" opacity={0.6} />
  </Svg>
);

// The filled gold star used for rewards and finished items.
export const GoldStar = ({ size = 24 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9z" fill={palette.sun} stroke={palette.sunEdge} strokeWidth={1.4} strokeLinejoin="round" />
  </Svg>
);
