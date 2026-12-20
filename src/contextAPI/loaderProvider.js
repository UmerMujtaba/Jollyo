import { palette } from '../theme';
import React, {useState, createContext, useContext} from 'react';
import {ActivityIndicator, Modal, Text, View} from 'react-native';

import { wp } from '../constants/dimensions';
import fonts from '../constants/fonts';

const LoaderContext = createContext();

export const LoaderProvider = ({children}) => {
  const [loader, setLoader] = useState(false);

  return (
    <LoaderContext.Provider
      value={{
        loader,
        setLoader,
      }}>
      <View>
        <Modal transparent={true} onRequestClose={() => null} visible={loader}>
          <View
            style={{
              flex: 1,
              backgroundColor: palette.sky,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              style={{
                borderRadius: 15,
                backgroundColor: palette.card,
                padding: 25,
              }}>
              <ActivityIndicator
                size="large"
                color={palette.skyStrong}
              />
              <Text
                style={{
                  fontSize: wp(5),
                  // fontWeight: '200',
                  fontFamily: 'Nunito-ExtraBold',
                  color: palette.skyStrong,
                  opacity: 1,
                }}>
                {'Loading'}
              </Text>
            </View>
          </View>
        </Modal>
      </View>
      {children}
    </LoaderContext.Provider>
  );
};

export const useLoaderProvider = () => useContext(LoaderContext);
