import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { BodyLg, H1, Kiddu } from '../../kz';
import { palette } from '../../../theme';

// Auth hero from the design: 300px tinted panel, 48px bottom corners,
// two soft accent circles + sparkles, title bottom-left, Kiddu peeking bottom-right.
export const HeadingText = ({ title = 'Welcome!', sub = 'Grown-ups, start here.', pose = 'wave', tint = palette.skySoft, accent = palette.sky }) => {
  const { width } = useWindowDimensions();
  const s = width / 390;
  // Kiddu takes the right side; the title gets the rest, so it never slides under him on small phones.
  const kidduSize = Math.min(200 * s, width * 0.46);
  const textWidth = width - 24 - kidduSize * 0.86;
  return (
    <View style={[styles.hero, { backgroundColor: tint, height: 300 * s }]}>
      <Svg width={width} height={300 * s} viewBox="0 0 390 300" style={StyleSheet.absoluteFill} pointerEvents="none">
        <Circle cx={330} cy={60} r={120} fill={accent} opacity={0.2} />
        <Circle cx={40} cy={220} r={90} fill={accent} opacity={0.14} />
        <Circle cx={70} cy={110} r={8} fill="#fff" opacity={0.8} />
        <Circle cx={300} cy={180} r={6} fill="#fff" opacity={0.8} />
        <Circle cx={360} cy={240} r={12} fill="#fff" opacity={0.6} />
      </Svg>
      <View style={[styles.text, { left: 24, bottom: 34, width: textWidth }]}>
        <H1 accessibilityRole="header" adjustsFontSizeToFit numberOfLines={2} maxFontSizeMultiplier={1.2}>{title}</H1>
        <BodyLg style={{ marginTop: 6 }} maxFontSizeMultiplier={1.2}>{sub}</BodyLg>
      </View>
      <View style={[styles.kiddu, { right: -6 * s, bottom: -26 * s }]} pointerEvents="none">
        <Kiddu pose={pose} size={kidduSize} accessibilityLabel="" />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  hero: { borderBottomLeftRadius: 48, borderBottomRightRadius: 48, overflow: 'hidden' },
  text: { position: 'absolute' },
  kiddu: { position: 'absolute' },
});
