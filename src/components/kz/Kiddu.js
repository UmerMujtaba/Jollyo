import React from 'react';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

/**
 * Kiddu, the KidduZone mascot, drawn in vector so it scales on every device.
 * pose: 'wave' | 'cheer' | 'sleep' | 'build' | 'idle'
 * When the AI-painted Kiddu artwork is available, swap this component's
 * body for an <Image> of the matching pose; the API stays the same.
 */
export const Kiddu = ({ pose = 'wave', size = 200, accessibilityLabel = 'Kiddu' }) => {
  const sky = '#4DA6FF';
  const edge = '#2F86E0';
  const id = `kb-${pose}`;
  const Arm = ({ d }) => (
    <>
      <Path d={d} stroke={edge} strokeWidth={20} fill="none" strokeLinecap="round" />
      <Path d={d} stroke={sky} strokeWidth={15} fill="none" strokeLinecap="round" />
    </>
  );
  const down = 'M42 124 C30 136 28 150 32 162';
  const downR = 'M158 124 C170 136 172 150 168 162';
  let arms;
  if (pose === 'wave') arms = [<Arm key="l" d="M42 118 C26 102 22 80 30 60" />, <Arm key="r" d={downR} />];
  else if (pose === 'cheer') arms = [<Arm key="l" d="M44 112 C28 92 26 70 34 50" />, <Arm key="r" d="M156 112 C172 92 174 70 166 50" />];
  else if (pose === 'build') arms = [<Arm key="l" d={down} />, <Arm key="r" d="M158 118 C176 110 184 94 180 80" />];
  else arms = [<Arm key="l" d={down} />, <Arm key="r" d={downR} />];

  const eyesOpen = [76, 124].map(x => (
    <G key={x}>
      <Ellipse cx={x} cy={102} rx={16} ry={19} fill="#fff" />
      <Circle cx={x + 3} cy={106} r={10} fill="#2E2A4F" />
      <Circle cx={x + 7} cy={101} r={3.6} fill="#fff" />
      <Circle cx={x} cy={111} r={1.6} fill="#fff" />
    </G>
  ));
  const eyesArc = (up) => [76, 124].map(x => (
    <Path key={x} d={up ? `M${x - 14} 108 Q${x} 90 ${x + 14} 108` : `M${x - 14} 104 Q${x} 116 ${x + 14} 104`} stroke="#2E2A4F" strokeWidth={6.5} fill="none" strokeLinecap="round" />
  ));

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" accessible accessibilityLabel={accessibilityLabel}>
      <Defs>
        <RadialGradient id={id} cx="38%" cy="32%" r="75%">
          <Stop offset="0" stopColor="#7CC0FF" />
          <Stop offset="0.65" stopColor={sky} />
          <Stop offset="1" stopColor="#3A93EE" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={100} cy={190} rx={56} ry={8} fill="#2E2A4F" opacity={0.1} />
      {arms}
      <Ellipse cx={74} cy={178} rx={20} ry={11} fill={edge} />
      <Ellipse cx={126} cy={178} rx={20} ry={11} fill={edge} />
      <Path d="M100 38 C100 24 106 16 116 12" stroke="#2E2A4F" strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d="M118 3 l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3-9.3-4.9-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5z" fill="#FFD84D" stroke="#E9B92A" strokeWidth={3} strokeLinejoin="round" />
      <Circle cx={100} cy={110} r={72} fill={`url(#${id})`} />
      <Ellipse cx={100} cy={146} rx={46} ry={34} fill="#CFE7FF" />
      <Ellipse cx={70} cy={66} rx={18} ry={9} fill="#fff" opacity={0.4} transform="rotate(-30 70 66)" />
      {pose === 'cheer' ? eyesArc(true) : pose === 'sleep' ? eyesArc(false) : eyesOpen}
      {pose === 'cheer' ? (
        <Path d="M80 126 Q100 160 120 126 Z" fill="#2E2A4F" stroke="#2E2A4F" strokeWidth={4} strokeLinejoin="round" />
      ) : pose === 'sleep' ? (
        <Ellipse cx={100} cy={134} rx={7} ry={6} fill="#2E2A4F" />
      ) : (
        <Path d="M86 130 Q100 144 114 130" stroke="#2E2A4F" strokeWidth={6} fill="none" strokeLinecap="round" />
      )}
      <Ellipse cx={52} cy={126} rx={11} ry={7} fill="#FF8C8C" opacity={0.8} />
      <Ellipse cx={148} cy={126} rx={11} ry={7} fill="#FF8C8C" opacity={0.8} />
      {pose === 'sleep' && (
        <G>
          <Path d="M36 82 C44 30 156 26 166 80 Z" fill="#A78BFA" />
          <Path d="M34 82 C70 70 132 70 168 80" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" />
          <Path d="M130 36 C158 20 184 28 188 54" stroke="#A78BFA" strokeWidth={14} fill="none" strokeLinecap="round" />
          <Circle cx={188} cy={60} r={10} fill="#fff" stroke="#8767EE" strokeWidth={3} />
        </G>
      )}
      {pose === 'build' && (
        <G>
          <Path d="M36 82 C40 34 160 34 164 82 Z" fill="#FFD84D" stroke="#E9B92A" strokeWidth={4} strokeLinejoin="round" />
          <Rect x={24} y={76} width={152} height={16} rx={8} fill="#FFD84D" stroke="#E9B92A" strokeWidth={4} />
        </G>
      )}
    </Svg>
  );
};
export default Kiddu;
