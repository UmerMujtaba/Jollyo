import React, { useState } from 'react';
import FastImage from 'react-native-fast-image';
import { images } from '../../assets/images';

// An online picture that falls back on its own: one broken picture no longer
// turns every picture on the screen into the placeholder. Cached pictures still
// show when offline.
export const NetImage = ({ uri, style, resizeMode = FastImage.resizeMode.contain }) => {
  const [failed, setFailed] = useState(false);
  return (
    <FastImage
      key={uri}
      source={!uri || failed ? images.defaultImg : { uri, priority: FastImage.priority.normal }}
      defaultSource={images.defaultImg}
      style={style}
      resizeMode={resizeMode}
      onError={() => setFailed(true)}
    />
  );
};
export default NetImage;
