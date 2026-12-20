// KidduZone design tokens — "Storybook world, clean premium" direction.
// Single source of truth for colours, type, spacing, radius and shadows.
// Mirrors the KidduZone design system artifact (tokens.json).
import { Platform } from 'react-native';

export const palette = {
  page: '#FFFBF5', // warm off-white background
  card: '#FFFFFF',
  sunken: '#F4EEE4', // tracks, inputs, locked tiles
  line: '#EADFCF', // hairline borders
  lineSoft: '#EFE6D8',
  ink: '#2E2A4F', // all text (13:1 on page)
  inkMuted: '#6B6890', // secondary text (5.1:1 on page)
  inkFaint: '#A9A3C2', // locked/disabled glyphs (decorative only)
  white: '#FFFFFF',

  sky: '#4DA6FF',
  skySoft: '#E3F1FF',
  skyStrong: '#1A6FC7', // primary buttons & links (white text 5.1:1)
  sun: '#FFD84D',
  sunSoft: '#FFF5CC',
  sunEdge: '#E9B92A',
  coral: '#FF7A7A',
  coralSoft: '#FFE5E5',
  mint: '#5ED3A5',
  mintSoft: '#DDF7EC',
  mintStrong: '#1F7A55', // text on mintSoft
  purple: '#A78BFA',
  purpleSoft: '#EEE9FE',
  purpleStrong: '#8767EE',
  oops: '#FFA45C', // gentle "try again" (never red)
  oopsSoft: '#FFF0E3',
  oopsStrong: '#A3520F',
  gold: '#F5B700',
  scrim: 'rgba(46, 42, 79, 0.5)',
};

// One accent per subject, used for that subject everywhere.
export const subjectColors = {
  alphabets: { accent: palette.sky, soft: palette.skySoft },
  numbers: { accent: palette.sun, soft: palette.sunSoft },
  shapes: { accent: palette.coral, soft: palette.coralSoft },
  animals: { accent: palette.mint, soft: palette.mintSoft },
  quiz: { accent: palette.purple, soft: palette.purpleSoft },
  poems: { accent: palette.purple, soft: palette.purpleSoft },
};

export const fontFamily = {
  display: 'Baloo2-ExtraBold',
  displayBold: 'Baloo2-Bold',
  body: 'Nunito-SemiBold',
  bodyBold: 'Nunito-Bold',
  bodyHeavy: 'Nunito-ExtraBold',
  bodyBlack: 'Nunito-Black',
};

export const type = {
  hero: { fontFamily: fontFamily.display, fontSize: 40, lineHeight: 46, color: palette.ink },
  h1: { fontFamily: fontFamily.display, fontSize: 32, lineHeight: 38, color: palette.ink },
  h2: { fontFamily: fontFamily.display, fontSize: 24, lineHeight: 30, color: palette.ink },
  title: { fontFamily: fontFamily.bodyHeavy, fontSize: 20, lineHeight: 26, color: palette.ink },
  bodyLg: { fontFamily: fontFamily.bodyBold, fontSize: 18, lineHeight: 26, color: palette.inkMuted },
  body: { fontFamily: fontFamily.body, fontSize: 16, lineHeight: 24, color: palette.ink },
  label: { fontFamily: fontFamily.bodyHeavy, fontSize: 14, lineHeight: 18, color: palette.ink },
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 };
export const radius = { sm: 12, md: 16, card: 24, lg: 28, xl: 32, pill: 999 };
export const size = { touch: 56, button: 64, audio: 72, mic: 128, tabbar: 84 };

const iosShadow = (y, blur, opacity, color = palette.ink) => ({
  shadowColor: color,
  shadowOffset: { width: 0, height: y },
  shadowRadius: blur / 2,
  shadowOpacity: opacity,
});
export const shadow = {
  soft: Platform.select({ ios: iosShadow(8, 24, 0.08), default: { elevation: 3 } }),
  lift: Platform.select({ ios: iosShadow(16, 40, 0.14), default: { elevation: 8 } }),
  button: Platform.select({ ios: iosShadow(10, 24, 0.3, palette.skyStrong), default: { elevation: 4 } }),
};

export const theme = { palette, subjectColors, fontFamily, type, space, radius, size, shadow };
export default theme;
