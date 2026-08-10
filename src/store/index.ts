import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import { STORAGE_KEYS } from "@/constants";
import authReducer from "./slices/authSlice";
import repositoryReducer from "./slices/repositorySlice";
import chatReducer from "./slices/chatSlice";
import themeReducer from "./slices/themeSlice";
import notificationReducer from "./slices/notificationSlice";
import settingsReducer from "./slices/settingsSlice";
import uiReducer from "./slices/uiSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  repository: repositoryReducer,
  chat: chatReducer,
  theme: themeReducer,
  notification: notificationReducer,
  settings: settingsReducer,
  ui: uiReducer,
});

const persistConfig = {
  key: STORAGE_KEYS.ROOT_PERSIST,
  storage,
  whitelist: ["auth", "theme", "settings", "ui"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
