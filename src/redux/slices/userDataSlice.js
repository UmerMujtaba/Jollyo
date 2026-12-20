import {createSlice} from '@reduxjs/toolkit';
// Avatars are drawn in code (components/kz/Avatar). Only the avatar key is stored.
const AVATAR_KEYS = ['bear', 'cat', 'bunny', 'lion', 'frog'];
export const avatarFor = gender => (gender === 'girl' ? 'cat' : gender === 'boy' ? 'lion' : gender ? 'frog' : 'bear');
const cleanAvatar = (a, gender) => (AVATAR_KEYS.includes(a) ? a : avatarFor(gender));

const initialState = {
  username: '',
  gender: null,
  age: 1,
  imagePath: '',
  avatar: null,
  userId: null,
  isNewUser: false,
};

const UserSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUsername: (state, action) => {
      state.username = action.payload;
    },
    setGender: (state, action) => {
      const g = typeof action.payload === 'string' ? action.payload : action.payload.gender;
      state.gender = g;
      if (!AVATAR_KEYS.includes(state.avatar)) state.avatar = avatarFor(g);
    },
    setAvatar: (state, action) => {
      state.avatar = cleanAvatar(action.payload, state.gender);
    },
    setAge: (state, action) => {
      state.age = action.payload;
    },
    setUserId: (state, action) => {
      state.userId = action.payload;
    },
    setUserData: (state, action) => {
      const {username, gender, age, avatar} = action.payload;

      state.username = username;
      state.gender = gender;
      state.age = age;
      state.imagePath = '';
      state.avatar = cleanAvatar(avatar, gender);
    },
    setNewUser: (state, action) => {
      state.isNewUser = action.payload;
    },
    resetUserData: state => {
      state.username = '';
      state.gender = null;
      state.age = 1;
      state.imagePath = '';
      state.avatar = null;
      state.isNewUser = false; // Reset flag
    },
  },
});

export const {
  setUsername,
  setGender,
  setAvatar,
  setAge,
  setUserId,
  resetUserData,
  setUserData,
  setNewUser,
} = UserSlice.actions;

export default UserSlice.reducer;
