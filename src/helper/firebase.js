// src/utils/firebase.js
import firestore from '@react-native-firebase/firestore';
import { setFetchedRewards } from '../redux/slices';
import { addReward, getRewards, logFirebaseError } from '../services/firebase/db';

const usersCollection = firestore().collection('users');

export const storeUserData = async (userId, name, gender, age) => {
  try {
    await usersCollection.doc(userId).set({ name, gender, age }, { merge: true });
    console.log('User data stored in Firestore');
  } catch (error) {
    console.error('Error storing user data:', error);
  }
};

export const fetchUserData = async userId => {
  try {
    const userDoc = await usersCollection.doc(userId).get();
    if ((typeof userDoc.exists === 'function' ? userDoc.exists() : userDoc.exists)) {
      return userDoc.data();
    } else {
      console.log('User data not found');
      return null;
    }
  } catch (error) {
    console.error('Error fetching user data:', error);
    return null;
  }
};

export const fetchRewards = userId => async dispatch => {
  try {
    const rewardsData = await getRewards(userId);
    dispatch(setFetchedRewards(rewardsData));
  } catch (error) {
    // Offline or permission problem: keep the stickers we already have on the device.
    logFirebaseError(error);
  }
};

export const saveUserReward = (userId, rewardType, rewardData) => addReward(rewardType, rewardData, userId);
