import { Platform } from 'react-native';
import Tts from 'react-native-tts';

/**
 * Text-to-speech that never throws and never speaks before the engine is ready.
 * Android binds the TTS engine asynchronously: a speak() that arrives before it is bound is
 * dropped ("speak failed: not bound to TTS engine"), which is why the first taps were silent.
 * Every call now waits for the engine, then sets English and speaks.
 */
const raw = {};
['speak', 'stop', 'setDefaultRate', 'setDefaultPitch', 'setDefaultVoice', 'setDefaultLanguage', 'getInitStatus', 'voices'].forEach(name => {
  raw[name] = typeof Tts[name] === 'function' ? Tts[name].bind(Tts) : null;
});
// ONE voice for the whole app: same speed, same pitch, same (female, offline) voice everywhere.
// 1.0 = normal Android speed. iOS uses a different scale (0.5 = normal).
export const SPEECH_RATE = Platform.OS === 'ios' ? 0.4 : 0.7;
export const SPEECH_PITCH = 1.0;
// Female English voices, best first. Google engine names, then Apple ones.
const FEMALE = ['en-us-x-sfg', 'en-us-x-tpf', 'en-us-x-iob', 'en-us-x-iog', 'en-us-x-tpc', 'samantha', 'ava', 'allison', 'susan', 'karen'];
const isFemale = v => {
  const n = String(v.id || v.name || '').toLowerCase();
  return FEMALE.some(f => n.includes(f)) || /^smtf\d/i.test(n) || /female/i.test(n);
};
let voiceId = null;
const pickVoice = async () => {
  try {
    const list = (await raw.voices()) || [];
    const offline = list.filter(v => !v.notInstalled && !v.networkConnectionRequired);
    const us = offline.filter(v => /^en[-_]us/i.test(v.language || ''));
    const usable = us.some(isFemale) ? us : offline.filter(v => /^en/i.test(v.language || '')); // else any English female voice
    const rank = v => { const n = String(v.id || '').toLowerCase(); const i = FEMALE.findIndex(f => n.includes(f)); return i < 0 ? 99 : i; };
    const best = usable.filter(isFemale).sort((a, b) => rank(a) - rank(b))[0];
    if (best) { voiceId = best.id; await raw.setDefaultVoice(best.id); }
  } catch (_) { /* keep the engine's default voice */ }
};
const quiet = p => { if (p && typeof p.catch === 'function') p.catch(() => {}); return p; };

// Screens' own speed/pitch/voice options are ignored: every word sounds the same.
const speakOptions = () => (Platform.OS === 'ios' ? { iosVoiceId: voiceId || undefined, rate: SPEECH_RATE } : {});

let readyPromise = null;
let asked = false;
const whenReady = () => {
  if (!readyPromise) {
    readyPromise = new Promise(resolve => {
      try {
        const p = raw.getInitStatus ? raw.getInitStatus() : null;
        if (!p || typeof p.then !== 'function') { resolve(true); return; }
        p.then(async () => {
          try { if (raw.setDefaultLanguage) await raw.setDefaultLanguage('en-US'); } catch (_) {}
          if (raw.voices && raw.setDefaultVoice) await pickVoice(); // voice before rate: some engines reset rate on voice change
          try { if (raw.setDefaultRate) await raw.setDefaultRate(SPEECH_RATE, true); } catch (_) {}
          try { if (raw.setDefaultPitch) await raw.setDefaultPitch(SPEECH_PITCH); } catch (_) {}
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
  Tts.speak = text => {
    whenReady().then(() => {
      try { quiet(raw.speak(String(text), speakOptions())); } catch (_) {}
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

/** Stop whatever is being said and say this right away (the one way screens should speak). */
export const say = text => {
  if (text == null || text === '') return;
  whenReady().then(() => {
    try { quiet(raw.stop && raw.stop()); } catch (_) {}
    try { quiet(raw.speak(String(text), speakOptions())); } catch (_) {}
  });
};
export default Tts;
