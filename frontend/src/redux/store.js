import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/es/storage'
import authSlice from './authSlice'
import blogSlice from './blogSlice'
import commentSlice from './commentSlice'

const authPersistConfig = {
  key: 'auth',
  storage,
  blacklist: ['loading'], // Isse loading kabhi save nahi hoga
}

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
  blacklist: ['auth'], // auth ko upar wale config se handle kar rahe hain
}

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authSlice),
  blog: blogSlice,
  comment: commentSlice,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})