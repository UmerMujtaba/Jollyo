import { palette } from '../../../theme';
import {StyleSheet} from 'react-native';

import {hp, rfs, rhp, rwp, wp} from '../../../constants/dimensions';
import fonts from '../../../constants/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imgStyle: {
    height: hp(30),
    width: wp(70),
    bottom: hp(-5),
      right:wp(10),
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 10,
  },
  emailInputField: {
    fontSize: rfs(6),
  },
  passwordInputField: {
    fontSize: rfs(6),
  },
  errorBorder: {
    borderColor: palette.oops,
    borderWidth: 1,
  },
  errorMessage: {
    color: palette.oopsStrong,
    width: '85%',
    paddingHorizontal: rhp(20),
    fontSize: rfs(4),
    marginTop: rhp(-10),
    marginBottom: rhp(20),
    fontFamily: 'Nunito-ExtraBold',
  },
  inputView: {
    paddingHorizontal: rwp(20),
  },
   passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    width: '100%',
    marginTop: 0,
  },
   eyeIconContainer: {
    // backgroundColor:'red',
    position: 'absolute',
    right: 0,
    bottom: rhp(24),
    paddingHorizontal: wp(6),
    // paddingVertical: rhp(5),
    padding: rwp(5),

    zIndex: 1,
  },
  eyeIcon: {
    width: rwp(24),
    height: rhp(24),
    tintColor: palette.ink,
    resizeMode: 'contain',
  },
});
