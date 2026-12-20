import { palette } from '../../../../theme';
import { StyleSheet } from 'react-native';

import { hp, rhp, rwp, wp } from '../../../../constants/dimensions';
import fonts from '../../../../constants/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: hp(8),
  },

  btnContainer: {
    backgroundColor: palette.sunken,
    borderRadius: 12,
    height: rhp(45),
  },
  btnContainerInside: {
    height: rhp(40),
    backgroundColor: palette.card,
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: palette.lineSoft,
    borderWidth: 0.5,
  },
  animalName: {
    paddingHorizontal: rwp(15),
    fontFamily: 'Baloo2-Bold',
    fontSize: wp(6),

    color: palette.ink,
    textAlign: 'center',
    paddingTop: rhp(5),
  },
  columnWrapperStyle: {
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 12,
  },
  contentContainerStyle: {
    paddingVertical: rhp(20),
    paddingBottom: rhp(150),
  },
  circleWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    margin: rhp(10),
  },
  circle: {
    width: rhp(160),
    height: rhp(160),
    borderRadius: rhp(80),
    justifyContent: 'center',
    alignItems: 'center',
    // margin: rhp(10),
  },
  letterText: color => ({
    fontFamily: 'Baloo2-Bold',
    fontSize: wp(8),

    letterSpacing: 0,
    color: color === '#000000' ? '#fff' : '#000000',
  }),
});
