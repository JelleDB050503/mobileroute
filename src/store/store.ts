import { combineReducers, configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
persistReducer,
persistStore,
FLUSH,
REHYDRATE,
PAUSE,
PERSIST,
PURGE,
REGISTER,
} from 'redux-persist';

import favorietenReducer from './favorieten/slice';
import bezochtReducer from './bezocht/slice';
import themaReducer from './thema/slice'; // ← nieuw

const rootReducer = combineReducers({
favorieten: favorietenReducer,
bezocht: bezochtReducer,
thema: themaReducer, // ← nieuw
});

const persistConfig = {
key: 'literaire-route-gent',
storage: AsyncStorage,
version: 1,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
reducer: persistedReducer,
middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type StoreState = ReturnType<typeof store.getState>;