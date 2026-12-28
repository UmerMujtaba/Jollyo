import Tts from 'react-native-tts';

/**
 * Text-to-speech that never throws and never speaks before the engine is ready.
 * Android binds the TTS engine asynchronously: a speak() that arrives before it is bound is
 * dropped ("speak failed: not bound to TTS engine"), which is why the first taps were silent.
 * Every call now waits for the engine, then sets English and speaks.
 */
const raw = {};
['speak', 'stop', 'setDefaultRate', 'setDefaultPitch', 'setDefaultVoice', 'setDefaultLanguage', 'getInitStatus'].forEach(name => {
  raw[name] = typeof Tts[name] === 'function' ? Tts[name].bind(Tts) : null;
});
// One clear, friendly speed for the whole app (1.0 = normal Android speed).
export const SPEECH_RATE = 0.85;
const quiet = p => { if (p && typeof p.catch === 'function') p.catch(() => {}); return p; };

let readyPromise = null;
let asked = false;
const whenReady = () => {
  if (!readyPromise) {
    readyPromise = new Promise(resolve => {
      try {
        const p = raw.getInitStatus ? raw.getInitStatus() : null;
        if (!p || typeof p.then !== 'function') { resolve(true); return; }
        p.then(() => {
          quiet(raw.setDefaultLanguage && raw.setDefaultLanguage('en-US'));
          quiet(raw.setDefaultRate && raw.setDefaultRate(SPEECH_RATE, true));
          resolve(true);
        }).catch(err => {
          // No voice data / no engine: ask Android to install it, once per app run.
          if (!asked) {
            asked = true;
            try {
              if (err && err.code === 'no_engine') Tts.requestInstallEngine();
              else if (err && (err.code === 'lang_missing_data' || err.code === 'lang_not_supported')) Tts.requestInstallData();
            } catch (_) {}
          }
          readyPromise = null; // try again on the next tap
          resolve(false);
        });
      } catch (_) { readyPromise = null; resolve(false); }
    });
  }
  return readyPromise;
};

if (!Tts.__safe) {
  Tts.__safe = true;
  Tts.speak = (text, options) => {
    whenReady().then(() => {
      try { quiet(raw.speak(String(text), options)); } catch (_) {}
    });
    return Promise.resolve();
  };
  // Screens used to set their own (very slow) speeds; keep the app's one speed instead.
  Tts.setDefaultRate = () => Promise.resolve();
  // Same for pitch and Apple-only voice names: the natural voice, everywhere.
  Tts.setDefaultPitch = () => Promise.resolve();
  Tts.setDefaultVoice = () => Promise.resolve();
  ['stop', 'setDefaultLanguage'].forEach(name => {
    if (!raw[name]) return;
    Tts[name] = (...args) => {
      whenReady().then(() => { try { quiet(raw[name](...args)); } catch (_) {} });
      return Promise.resolve();
    };
  });
  whenReady();
}

export const ensureTts = whenReady;
export default Tts;
