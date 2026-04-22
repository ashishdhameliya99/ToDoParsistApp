import userReducer from './slice/userSlice';
import { PersistConfig, persistReducer, persistStore } from 'redux-persist';
import { configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig: PersistConfig<ReturnType<typeof userReducer>> = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['user'],
  blacklist: ['user'],
};

const persistedReducer = persistReducer(persistConfig, userReducer);
export const store = configureStore({
  reducer: {
    user: persistedReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
export const persistor = persistStore(store);
