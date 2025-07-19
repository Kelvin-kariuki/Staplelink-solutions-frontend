import type { CartItem } from "@/components/pages/Cart/cart.types";
import { calculateTotals } from "@/components/utils/cartUtils";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

export type CartState = {
  items: CartItem[];
  total: number;
  itemCount: number;
  isLoading: boolean;
  error: string | null;
  currentUserId: string | null;
};

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
  isLoading: false,
  error: null,
  currentUserId: null,
};

// Async thunk to sync cart data between Redux persist and user-specific localStorage
export const syncUserCart = createAsyncThunk(
  "cart/syncUserCart",
  async (userId: string, { getState }) => {
    try {
      const state = getState() as { cart: CartState };
      const currentCart = state.cart;

      // Save current user's cart if there is one and it's different from the requested user
      if (
        currentCart.currentUserId &&
        currentCart.currentUserId !== userId &&
        (currentCart.items.length > 0 || currentCart.total > 0)
      ) {
        const currentUserCartKey = `userCart_${currentCart.currentUserId}`;
        const currentCartData = {
          items: currentCart.items,
          total: currentCart.total,
          itemCount: currentCart.itemCount,
        };
        localStorage.setItem(
          currentUserCartKey,
          JSON.stringify(currentCartData)
        );
        console.log(`Saved cart for user ${currentCart.currentUserId}`);
      }

      // Load the requested user's cart
      const userCartKey = `userCart_${userId}`;
      const savedCart = localStorage.getItem(userCartKey);

      if (savedCart) {
        try {
          const cartData = JSON.parse(savedCart);
          console.log(`Loaded cart for user ${userId}:`, cartData);
          return {
            items: cartData.items || [],
            total: cartData.total || 0,
            itemCount: cartData.itemCount || 0,
            userId,
          };
        } catch (parseError) {
          console.error(
            `Error parsing saved cart for user ${userId}:`,
            parseError
          );
          // Clear corrupted data
          localStorage.removeItem(userCartKey);
        }
      }

      console.log(
        `No saved cart found for user ${userId}, initializing empty cart`
      );
      return {
        items: [],
        total: 0,
        itemCount: 0,
        userId,
      };
    } catch (error) {
      console.error("Error syncing user cart:", error);
      return {
        items: [],
        total: 0,
        itemCount: 0,
        userId,
      };
    }
  }
);

// Async thunk to save user's cart to localStorage
export const saveUserCart = createAsyncThunk(
  "cart/saveUserCart",
  async (userId: string, { getState }) => {
    try {
      const state = getState() as { cart: CartState };
      const { items, total, itemCount } = state.cart;

      const userCartKey = `userCart_${userId}`;
      const cartData = { items, total, itemCount };

      localStorage.setItem(userCartKey, JSON.stringify(cartData));

      return { userId, success: true };
    } catch (error) {
      console.error("Error saving user cart:", error);
      throw error;
    }
  }
);

// New thunk to clear current user's cart from localStorage
export const clearUserCartStorage = createAsyncThunk(
  "cart/clearUserCartStorage",
  async (userId: string) => {
    try {
      const userCartKey = `userCart_${userId}`;
      localStorage.removeItem(userCartKey);
      console.log(`Cleared localStorage cart for user ${userId}`);
      return { userId, success: true };
    } catch (error) {
      console.error("Error clearing user cart from localStorage:", error);
      throw error;
    }
  }
);

// New thunk to clear anonymous cart (called when user explicitly wants to start fresh)
export const clearAnonymousCart = createAsyncThunk(
  "cart/clearAnonymousCart",
  async () => {
    try {
      // Clear anonymous cart from localStorage if it exists
      localStorage.removeItem("anonymousCart");
      console.log("Cleared anonymous cart");
      return { success: true };
    } catch (error) {
      console.error("Error clearing anonymous cart:", error);
      throw error;
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }

      // Recalculate totals
      const totals = calculateTotals(state.items);
      state.total = totals.total;
      state.itemCount = totals.itemCount;
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id != action.payload);
      const totals = calculateTotals(state.items);
      state.total = totals.total;
      state.itemCount = totals.itemCount;
    },
    increment: (state, action: PayloadAction<string>) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) item.quantity++;
      const totals = calculateTotals(state.items);
      state.total = totals.total;
      state.itemCount = totals.itemCount;
    },
    decrement: (state, action: PayloadAction<string>) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        if (item.quantity === 1) {
          // If quantity is 1, remove the item entirely
          state.items = state.items.filter((i) => i.id !== action.payload);
        } else {
          item.quantity -= 1;
        }
      }

      const totals = calculateTotals(state.items);
      state.total = totals.total;
      state.itemCount = totals.itemCount;
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
    },
    // New action to clear cart and reset user
    clearCartAndUser: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
      state.currentUserId = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle loadUserCart
      .addCase(syncUserCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(syncUserCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.itemCount = action.payload.itemCount;
        state.currentUserId = action.payload.userId;
        state.error = null;
      })
      .addCase(syncUserCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to load user cart";
        // Keep current cart state on error
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  increment,
  decrement,
  clearCart,
  clearCartAndUser,
  setLoading,
  setError,
} = cartSlice.actions;

export default cartSlice.reducer;
