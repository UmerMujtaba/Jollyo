import React from 'react';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { palette } from '../../theme';

// Thick-stroke rounded icon set (24px grid, 2.75 stroke). Matches the design.
const P = {
  games: [['rect', { x: 2.5, y: 7, width: 19, height: 11, rx: 5.5 }], ['path', 'M7.5 10.5v4M5.5 12.5h4M15.5 11.5h.01M17.5 13.8h.01']],
  speak: [['rect', { x: 8.5, y: 2.5, width: 7, height: 12, rx: 3.5 }], ['path', 'M5 11a7 7 0 0 0 14 0M12 18v3.5']],
  draw: [['path', 'M14.5 4.5l5 5L10 19H5v-5z M12.5 6.5l5 5']],
  rewards: [['path', 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z']],
  settings: [['circle', { cx: 12, cy: 12, r: 3 }], ['path', 'M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1']],
  back: [['path', 'M15 5l-7 7 7 7']],
  forward: [['path', 'M9 5l7 7-7 7']],
  close: [['path', 'M6 6l12 12M18 6L6 18']],
  arrow: [['path', 'M5 12h14M13 6l6 6-6 6']],
  speaker: [['path', 'M4 9.5h3.5L12 5.5v13l-4.5-4H4z M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11']],
  play: [['path', 'M8 5.5v13l10.5-6.5z']],
  pause: [['path', 'M8.5 5v14M15.5 5v14']],
  lock: [['rect', { x: 5, y: 10.5, width: 14, height: 10, rx: 3 }], ['path', 'M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3']],
  check: [['path', 'M5 12.5l4.5 4.5L19 7.5']],
  crown: [['path', 'M3.5 8l4 3.5L12 5l4.5 6.5 4-3.5-2 10.5h-13z']],
  undo: [['path', 'M8 5L4 9l4 4 M4 9h10a6 6 0 0 1 0 12h-3']],
  flame: [['path', 'M12 21c-4 0-7-2.7-7-6.5 0-4 4-6 4-10 3 1.5 4 4 4 5.5 1-1 1.5-2 1.5-3.5 2.5 2 4.5 5 4.5 8 0 3.8-3 6.5-7 6.5z']],
  shield: [['path', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5']],
  wifiOff: [['path', 'M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 4-2.4M19 12.5a10 10 0 0 0-3.2-2.1M12 20h.01']],
  refresh: [['path', 'M20 11a8 8 0 1 0-2.3 5.7 M20 4v7h-7']],
  trash: [['path', 'M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13']],
  eraser: [['path', 'M8 20h12M4.5 14.5l9-9 5.5 5.5-7.5 7.5H9z']],
  save: [['path', 'M12 4v11M7 10l5 5 5-5M5 20h14']],
  stats: [['path', 'M5 20V11M12 20V4M19 20v-6']],
  book: [['path', 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20']],
  clock: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', 'M12 7v5l3.5 2']],
  logout: [['path', 'M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M9 8l-4 4 4 4M5 12h11']],
  chev: [['path', 'M9 5l7 7-7 7']],
  moon: [['path', 'M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z']],
  skipBack: [['path', 'M18 6l-8 6 8 6zM6 6v12']],
  skipNext: [['path', 'M6 6l8 6-8 6zM18 6v12']],
  search: [['circle', { cx: 11, cy: 11, r: 7 }], ['path', 'M20 20l-4-4']],
  mail: [['rect', { x: 3, y: 5, width: 18, height: 14, rx: 4 }], ['path', 'M4 7l8 6 8-6']],
  user: [['circle', { cx: 12, cy: 8, r: 4 }], ['path', 'M4 21a8 8 0 0 1 16 0']],
  eye: [['path', 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z'], ['circle', { cx: 12, cy: 12, r: 3 }]],
  eyeOff: [['path', 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z M4 4l16 16'], ['circle', { cx: 12, cy: 12, r: 3 }]],
};

export const Icon = ({ name, size = 28, color = palette.ink, strokeWidth = 2.75 }) => {
  const parts = P[name];
  if (!parts) return null;
  const common = { stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {parts.map(([kind, d], i) => {
        if (kind === 'rect') return <Rect key={i} {...d} {...common} />;
        if (kind === 'circle') return <Circle key={i} {...d} {...common} />;
        return <Path key={i} d={d} {...common} />;
      })}
    </Svg>
  );
};
export default Icon;
