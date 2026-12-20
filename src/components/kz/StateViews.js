import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { palette, radius, space } from '../../theme';
import { Body, BodyLg, H2, Label } from './KZText';
import { KZButton } from './KZButton';
import { Icon } from './Icon';
import { Kiddu } from './Kiddu';

// Shared loading / error / empty / offline states so every screen fails gracefully.

export const LoadingState = ({ message = 'Getting things ready…', compact }) => (
  <View style={[styles.center, compact && styles.compact]} accessibilityRole="progressbar" accessibilityLabel={message}>
    {!compact && <Kiddu pose="idle" size={120} accessibilityLabel="" />}
    <ActivityIndicator color={palette.skyStrong} size="large" />
    <BodyLg>{message}</BodyLg>
  </View>
);

export const ErrorState = ({ title = 'Oops, something went wrong', message = 'Please check your internet and try again.', onRetry, retrying }) => (
  <View style={styles.center} accessibilityLiveRegion="polite">
    <Kiddu pose="idle" size={140} accessibilityLabel="" />
    <H2 style={styles.text}>{title}</H2>
    <BodyLg style={styles.text}>{message}</BodyLg>
    {onRetry ? <KZButton title="Try again" icon="refresh" onPress={onRetry} loading={retrying} style={styles.btn} /> : null}
  </View>
);

export const EmptyState = ({ title, message, actionLabel, onAction, pose = 'wave' }) => (
  <View style={styles.center}>
    <Kiddu pose={pose} size={180} accessibilityLabel="" />
    <H2 style={styles.text}>{title}</H2>
    {message ? <BodyLg style={styles.text}>{message}</BodyLg> : null}
    {actionLabel ? <KZButton title={actionLabel} variant="sun" onPress={onAction} style={styles.btn} /> : null}
  </View>
);

export const InlineError = ({ message, onRetry }) => (
  <View style={styles.inline} accessibilityLiveRegion="polite">
    <Icon name="wifiOff" size={20} color={palette.oopsStrong} />
    <Body style={styles.inlineText}>{message}</Body>
    {onRetry ? <Label onPress={onRetry} style={styles.inlineRetry} accessibilityRole="button">Retry</Label> : null}
  </View>
);

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.xxl, gap: space.md, backgroundColor: palette.page },
  compact: { flex: 0, padding: space.xl, backgroundColor: 'transparent' },
  text: { textAlign: 'center' },
  btn: { alignSelf: 'stretch', marginTop: space.md },
  inline: { flexDirection: 'row', alignItems: 'center', gap: space.sm, backgroundColor: palette.oopsSoft, borderRadius: radius.md, paddingHorizontal: space.lg, paddingVertical: space.md },
  inlineText: { flex: 1, color: palette.oopsStrong },
  inlineRetry: { color: palette.skyStrong, padding: space.xs },
});
