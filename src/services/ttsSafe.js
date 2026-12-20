import Tts from 'react-native-tts';

// Text-to-speech calls reject when the phone has no voice data or engine. Speaking is
// a nice extra here, so make every call fail quietly instead of a red "Uncaught (in promise)".
['speak', 'stop', 'setDefaultRate', 'setDefaultPitch', 'setDefaultVoice', 'setDefaultLanguage', 'getInitStatus'].forEach(name => {
  const fn = Tts[name];
  if (typeof fn !== 'function' || fn.__safe) return;
  const safe = (...args) => {
    try {
      const r = fn.apply(Tts, args);
      if (r && typeof r.catch === 'function') r.catch(() => {});
      return r;
    } catch (e) {
      return undefined;
    }
  };
  safe.__safe = true;
  Tts[name] = safe;
});
export default Tts;
