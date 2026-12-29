import { useEffect, useRef } from 'react';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { fetchRewards } from '../../helper';
import { mergeGameProgress } from '../../redux/slices/gameProgressSlice';
import { mergeSpokenWords } from '../../redux/slices/alphabetsExerciseSlice';
import { logFirebaseError } from '../firebase/db';

/**
 * Keeps a child's progress with their account, so it comes back after logging in again
 * or on another phone:
 *   users/{uid}/progress/state = { games: {id: {level, step, best}}, lettersSpoken: {A: ['Apple', ...]} }
 * (the old `letters` counts are ignored: they went up on Next without speaking).
 * - On sign-in: read it (and the stickers) and merge into the app (the further one wins).
 * - While playing: save changes, at most every few seconds.
 * Works offline: Firestore queues the writes until the phone is back online.
 */
const docFor = uid => firestore().collection('users').doc(uid).collection('progress').doc('state');

export const ProgressSync = () => {
  const dispatch = useDispatch();
  const store = useStore();
  const games = useSelector(s => s.gameProgressReducer);
  const letters = useSelector(s => s.alphabetsExerciseReducer?.spoken);
  const uidRef = useRef(null);
  const loadedFor = useRef(null); // don't overwrite the cloud before it has been read
  const timer = useRef(null);

  useEffect(() => auth().onAuthStateChanged(async user => {
    clearTimeout(timer.current); // never save one account's progress into another
    uidRef.current = user?.uid || null;
    loadedFor.current = null;
    if (!user) return;
    const uid = user.uid;
    try {
      dispatch(fetchRewards(uid));
      const snap = await docFor(uid).get();
      const exists = typeof snap.exists === 'function' ? snap.exists() : snap.exists;
      const data = exists ? snap.data() || {} : {};
      if (uidRef.current !== uid) return;
      if (data.games) dispatch(mergeGameProgress(data.games));
      if (data.lettersSpoken) dispatch(mergeSpokenWords(data.lettersSpoken));
    } catch (e) {
      logFirebaseError(e); // offline: keep what's on the phone, try again next launch
    } finally {
      if (uidRef.current === uid) loadedFor.current = uid;
    }
  }), [dispatch]);

  useEffect(() => {
    const uid = uidRef.current;
    if (!uid || loadedFor.current !== uid) return undefined;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const st = store.getState();
      docFor(uid).set({
        games: st.gameProgressReducer || {},
        lettersSpoken: st.alphabetsExerciseReducer?.spoken || {},
        updatedAt: firestore.FieldValue.serverTimestamp(),
      }, { merge: true }).catch(logFirebaseError);
    }, 2500);
    return () => clearTimeout(timer.current);
  }, [games, letters, store]);

  return null;
};
export default ProgressSync;
