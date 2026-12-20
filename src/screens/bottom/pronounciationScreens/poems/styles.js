import { palette } from '../../../../theme';
import { StyleSheet } from 'react-native';
import {
  hp,
  isTablet,
  rfs,
  rhp,
  rwp,
  wp,
} from '../../../../constants/dimensions';
import fonts from '../../../../constants/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: hp(8),
  },
  appBarView: {
    marginTop: isTablet ? rhp(20) : rhp(10),
  },
  appBarTitle: {
    fontSize: wp(6),
  },
  columnWrapperStyle: {
    flexDirection: 'row',
    marginBottom: rhp(20),
  },
  contentContainerStyle: {
    paddingVertical: rhp(20),
    paddingBottom: rhp(300),
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: {
    paddingHorizontal: rwp(15),
    marginTop: rhp(20),
  },
  headerText: {
    fontFamily: 'Baloo2-Bold',
    color: palette.skyStrong,
    fontSize: wp(5),
    letterSpacing: 0,
  },
  roundedContainer: {
    marginTop: rhp(20),
    height: rhp(48),
    width: wp(90),
    borderWidth: 0.5,
    borderRadius: 30,
    borderColor: palette.sunEdge,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rwp(10),
    // shadowColor: colors.white,
    // shadowOffset: {
    //   width: 1,
    //   height: 1,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 40,
    // elevation: 20,
  },
  roundedContainer2: {
    marginVertical: rhp(10),
    height: rhp(48),
    width: wp(90),
    // borderWidth: 1,
    borderRadius: 30,
    backgroundColor: palette.card,
    borderWidth: 1.5,
    borderColor: palette.line,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rwp(10),
  },
  iconStyle: {
    fontSize: wp(6),

    marginHorizontal: rwp(5),
  },
  textInput: {
    flex: 1,
    fontFamily: 'Nunito-SemiBold',
    color: palette.skyStrong,
    fontSize: wp(4),

    letterSpacing: 0,
    paddingHorizontal: rwp(5),
  },
  absoluteView: {
    backgroundColor: palette.purple,
    alignItems: 'center',
    height: rhp(60),
    width: rhp(60),
    borderRadius: rhp(30),
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: isTablet ? rhp(300) : rhp(270),
    zIndex: 1,
    right: rwp(30),
    // transform: [{translateX: '-50%'}, {translateY: '-50%'}],
  },
  nameTitle: {
    fontFamily: 'Nunito-ExtraBold',
    color: palette.ink,
    fontSize: rfs(20),
    letterSpacing: 0,
    paddingHorizontal: rwp(20),
  },
  animatedContainer: {
    height: rwp(60),
    width: rwp(60),
    borderRadius: rwp(30),

    justifyContent: 'center',
    alignItems: 'center',
  },
  imgStyle: {
    height: rwp(60),
    width: rwp(60),
    borderRadius: rwp(30),
  },
});
