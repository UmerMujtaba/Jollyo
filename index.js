/**
 * @format
 */

import { AppRegistry, LogBox } from 'react-native';
import './src/services/ttsSafe';

// Emulators without a signed-in Play Store can't start billing; the Premium screen already says so.
LogBox.ignoreLogs(['[RN-IAP] Failed to initialize IAP connection']);
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
