import React from 'react';
import { Text } from 'react-native';
import { type as T } from '../../theme';

// Typography helpers. maxFontSizeMultiplier keeps large system text readable without breaking layouts.
const make = variant => ({ style, children, ...rest }) => (
  <Text maxFontSizeMultiplier={1.4} style={[T[variant], style]} {...rest}>{children}</Text>
);
export const Hero = make('hero');
export const H1 = make('h1');
export const H2 = make('h2');
export const Title = make('title');
export const BodyLg = make('bodyLg');
export const Body = make('body');
export const Label = make('label');
