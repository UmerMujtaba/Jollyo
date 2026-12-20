import { palette } from '../../../../theme';
import { StyleSheet } from 'react-native';
import fonts from '../../../../constants/fonts';
import { hp, rhp, rwp, wp } from '../../../../constants/dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: hp(8),
  },

  btnContainer: {
    backgroundColor: palette.sunken,
    borderRadius: 12,
    height: rhp(45),
    // width: rwp(100),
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
});
