import auth from '@react-native-firebase/auth';
import crashlytics from '@react-native-firebase/crashlytics';
import firestore from '@react-native-firebase/firestore';
import { REWARD_KEYS, normalizeSticker } from '../../games/stickers';
import { withRetry } from '../net/withRetry';

/**
 * Firestore access in one place, with retries, timeouts and safe shapes.
 *
 * Fixes the data-retrieval bugs:
 * - Images were saved to Firestore as local `require()` ids (numbers). Those ids differ between
 *   builds/devices, so rewards and avatars came back broken. We now store plain keys
 *   (sticker key/name, gender) and resolve the picture locally.
 * - Profile save used `.update()`, which throws `not-found` when the user doc doesn't exist yet.
 * - Login searched users by email (needs a collection query the rules usually block); we now read
 *   the user's own document by uid.
 */
export const REWARD_TYPES = REWARD_KEYS;

const log = e => {
  try { crashlytics().recordError(e instanceof Error ? e : new Error(String(e?.message || e))); } catch (_) {}
};

// Firestore keeps writes in a local queue when offline and the promise only settles once the
// server confirms. Wait up to 8s, then treat the write as queued instead of failing the UI.
const queuedWrite = p => Promise.race([p, new Promise(r => setTimeout(() => r('queued'), 8000))]);

export const userDoc = (uid = auth().currentUser?.uid) => (uid ? firestore().collection('users').doc(uid) : null);

// Sticker <-> Firestore
export const serializeSticker = s => ({ key: s?.key ?? null, name: s?.name || 'Sticker' });
export const hydrateSticker = (type, s) => normalizeSticker(type, s);

export async function getUserProfile(uid) {
  const ref = userDoc(uid);
  if (!ref) return null;
  const snap = await withRetry(() => ref.get(), { retries: 2, label: 'profile' });
  return (typeof snap.exists === 'function' ? snap.exists() : snap.exists) ? snap.data() || null : null;
}

export async function saveUserProfile(data, uid) {
  const ref = userDoc(uid);
  if (!ref) throw Object.assign(new Error('Not signed in'), { code: 'auth/no-user' });
  const clean = { ...data };
  delete clean.imagePath; // never store local image ids
  await queuedWrite(ref.set({ ...clean, updatedAt: firestore.FieldValue.serverTimestamp() }, { merge: true }));
}

export async function getRewards(uid) {
  const ref = userDoc(uid);
  const empty = REWARD_KEYS.reduce((o, k) => ({ ...o, [k]: [] }), {});
  if (!ref) return empty;
  const snap = await withRetry(() => ref.collection('rewards').get(), { retries: 2, label: 'rewards' });
  snap.forEach(doc => {
    if (REWARD_TYPES.includes(doc.id)) {
      const list = Array.isArray(doc.data()?.rewards) ? doc.data().rewards : [];
      empty[doc.id] = list.map(x => hydrateSticker(doc.id, x)).filter(Boolean);
    }
  });
  return empty;
}

export async function addReward(type, sticker, uid) {
  const ref = userDoc(uid);
  if (!ref || !REWARD_TYPES.includes(type)) return;
  try {
    await queuedWrite(
      ref.collection('rewards').doc(type).set({ rewards: firestore.FieldValue.arrayUnion(serializeSticker(sticker)) }, { merge: true }),
    );
  } catch (e) {
    // Firestore queues writes offline; a hard failure is logged, the local sticker stays.
    log(e);
  }
}

export { log as logFirebaseError };
