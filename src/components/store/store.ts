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
import cartReducer from "./slices/cartSlice";
import authReducer from "./slices/authSlice";

const dualStorage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      // Try localStorage first, then sessionStorage as fallback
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
      // Save to both storages simultaneously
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
      // Remove from both storages
      await Promise.all([
        storage.removeItem(key),
        storageSession.removeItem(key),
      ]);
    } catch (error) {
      console.error("Error removing item from dual storage:", error);
    }
  },
};

// Auth persist config
const authPersistConfig = {
  key: "auth",
  storage: dualStorage,
  whitelist: [
    "user",
    "token",
    "refreshToken",
    "isAuthenticated",
    "sessionExpiry",
  ],
  blacklist: ["isLoading", "error"],
};

// Cart persist config - persist cart data but exclude loading/error states
const cartPersistConfig = {
  key: "cart",
  storage: dualStorage,
  whitelist: ["items", "total", "itemCount"], // Persist cart data
  blacklist: ["isLoading", "error", "currentUserId"], // currentUserId will be set dynamically
};

// Create persisted reducers
const persistedAuthReducer = persistReducer(authPersistConfig, authReducer);
const persistedCartReducer = persistReducer(cartPersistConfig, cartReducer);

// Combine all reducers
const rootReducer = combineReducers({
  auth: persistedAuthReducer,
  cart: persistedCartReducer,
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

// Updated utility functions
export const storageUtils = {
  // Clear all persisted data from both storages
  clearAllPersistedData: async () => {
    const keys = ["persist:auth", "persist:cart"];
    await Promise.all(
      keys.flatMap((key) => [
        storage.removeItem(key),
        storageSession.removeItem(key),
      ])
    );
  },

  // Clear specific user's cart data
  clearUserCartData: async (userId: string) => {
    const userCartKey = `userCart_${userId}`;
    try {
      await storage.removeItem(userCartKey);
      console.log(`Cleared cart data for user: ${userId}`);
    } catch (error) {
      console.error(`Error clearing cart data for user ${userId}:`, error);
    }
  },

  // Clear all user cart data (for admin cleanup)
  clearAllUserCartData: async () => {
    try {
      const keys = Object.keys(localStorage);
      const userCartKeys = keys.filter((key) => key.startsWith("userCart_"));

      await Promise.all(userCartKeys.map((key) => storage.removeItem(key)));

      console.log(`Cleared ${userCartKeys.length} user cart entries`);
    } catch (error) {
      console.error("Error clearing all user cart data:", error);
    }
  },

  // Check if data exists in either storage
  hasPersistedData: async (key: string): Promise<boolean> => {
    const [localData, sessionData] = await Promise.all([
      storage.getItem(`persist:${key}`),
      storageSession.getItem(`persist:${key}`),
    ]);
    return !!(localData || sessionData);
  },

  // Check if specific user has cart data
  hasUserCartData: async (userId: string): Promise<boolean> => {
    try {
      const userCartKey = `userCart_${userId}`;
      const cartData = await storage.getItem(userCartKey);
      return !!cartData;
    } catch (error) {
      console.error(`Error checking cart data for user ${userId}:`, error);
      return false;
    }
  },
};
