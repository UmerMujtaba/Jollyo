import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

// true while the device has a usable connection. Starts optimistic to avoid a flash of "offline".
export const useIsOnline = () => {
  const [online, setOnline] = useState(true);
  useEffect(() => NetInfo.addEventListener(s => setOnline(!!s.isConnected && s.isInternetReachable !== false)), []);
  return online;
};
export default useIsOnline;
