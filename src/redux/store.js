import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {persistStore, persistReducer} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import alphabetsExerciseReducer from './slices/alphabetsExerciseSlice';
import rewardsReducer from './slices/rewardsSlice';
import userReducer from './slices/userDataSlice';
import timerReducer from './slices/timerSlice';
import premiumReducer from './slices/premiumSlice';
import gameProgressReducer from './slices/gameProgressSlice';

const reducers = combineReducers({
  alphabetsExerciseReducer,
  rewardsReducer,
  userReducer,
  timerReducer,
  premiumReducer,
  gameProgressReducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // whitelist: [
  //   'alphabetsExercise',
  //   'numbersExercise',
  //   'shapesExercise',
  //   'animalsExercise',
  //   'gamesExercise',
  //   'rewards',
  // ],
};

const persistedReducers = persistReducer(persistConfig, reducers);

const store = configureStore({
  reducer: persistedReducers,
  devTools: false,

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});

const persistor = persistStore(store);

export {persistor, store};
