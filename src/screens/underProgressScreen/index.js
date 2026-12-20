import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BodyLg, Hero, Kiddu, KZButton } from '../../components/kz';
import { navigateBack } from '../../navigationHandler/navigationRef';
import { palette, space } from '../../theme';

// "Coming soon" placeholder with builder Kiddu.
const UnderProgressScreen = () => (
  <View style={styles.root}>
    <View style={styles.center}>
      <View style={styles.circle}><Kiddu pose="build" size={240} accessibilityLabel="Kiddu building" /></View>
      <Hero style={styles.text} accessibilityRole="header">Coming soon!</Hero>
      <BodyLg style={styles.text}>Kiddu is building something fun for you.</BodyLg>
    </View>
    <KZButton title="Go back" variant="ghost" icon="back" onPress={() => navigateBack()} style={styles.btn} />
  </View>
);
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page, padding: space.xl, paddingBottom: space.xxxl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md },
  circle: { width: 300, height: 300, borderRadius: 150, backgroundColor: palette.sunSoft, alignItems: 'center', justifyContent: 'center', marginBottom: space.lg },
  text: { textAlign: 'center' },
  btn: { alignSelf: 'stretch' },
});
export default UnderProgressScreen;
