import { palette } from '../../../theme';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0

  },
  mainText: {
    color: palette.inkMuted,
    fontSize: 16,
    fontFamily: 'Nunito-SemiBold',
    letterSpacing: 0,
  },
  btnText: {
    color: palette.skyStrong,
    fontSize: 16,
    fontFamily: 'Nunito-ExtraBold',
    letterSpacing: 0,
  },
});
