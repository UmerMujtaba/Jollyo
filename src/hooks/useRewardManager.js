import { useDispatch } from 'react-redux';
import auth from '@react-native-firebase/auth';
import { addSticker } from '../redux/slices/rewardsSlice';
import { saveUserReward } from '../helper';

// Shows the sticker at once (local), then backs it up to Firestore in the background.
export const useRewardManager = () => {
  const dispatch = useDispatch();
  const awardRewardToUser = (rewardType, rewardDataArray) => {
    const uid = auth().currentUser?.uid;
    (rewardDataArray || []).forEach(sticker => {
      dispatch(addSticker({ type: rewardType, sticker }));
      if (uid) saveUserReward(uid, rewardType, sticker).catch(() => {});
    });
  };
  return { awardRewardToUser };
};
