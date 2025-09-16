import { configureStore } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import storageSession from "redux-persist/lib/storage/session";
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import cartSliceReducer from "./slices/cartSlice";
import productSliceReducer from "./slices/productsSlice";
import paymentSliceReducer from "./slices/paymentSlice";
import ordersSliceReducer from "./slices/ordersSlice";

const dualStorage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      // Try localStorage first, then sessionStorage as fallback.
      const localItem = await storage.getItem(key);
      if (localItem) return localItem;

      const sessionItem = await storageSession.getItem(key);
      return sessionItem;
    } catch (error) {
      console.error("Error getting item from dual storage:", error);
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      // Save to both storages simultaneously.
      await Promise.all([
        storage.setItem(key, value),
        storageSession.setItem(key, value),
      ]);
    } catch (error) {
      console.error("Error setting item in dual storage:", error);
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      // Remove from both storages.
      await Promise.all([
        storage.removeItem(key),
        storageSession.removeItem(key),
      ]);
    } catch (error) {
      console.error("Error removing item from dual storage:", error);
    }
  },
};

// Auth persist config.
const authPersistConfig = {
  key: "auth",
  storage: dualStorage,
  whitelist: ["user", "token", "sessionExpiry"], // persist session data.
  blacklist: ["isLoading", "error"], // don't persist transient states.
};

const cartPersistConfig = {
  key: "cart",
  storage, // localStorage.
  whitelist: ["cart"], // only keep cart items.
};

// Combine all reducers.
const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  cart: persistReducer(cartPersistConfig, cartSliceReducer),
  products: productSliceReducer,
  payment: paymentSliceReducer,
  orders: ordersSliceReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
