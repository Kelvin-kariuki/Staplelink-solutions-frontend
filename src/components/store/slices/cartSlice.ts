import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Cart } from "@/components/pages/Cart/cart.types";
import cartService from "@/components/services/cart/cartService";

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  error: string | null;
  lastSyncedAt?: string | null;
}

const initialState: CartState = {
  cart: null,
  isLoading: false,
  error: null,
  lastSyncedAt: null,
};

//Thunks
export const fetchCart = createAsyncThunk<
  Cart | null,
  void,
  { rejectValue: string }
>("cart/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await cartService.getCart();
    // backend returns data: { cart }
    return res.data?.data?.cart ?? null;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const addToCart = createAsyncThunk<
  Cart,
  { productId: string; quantity?: number },
  { rejectValue: string }
>("cart/add", async ({ productId, quantity = 1 }, { rejectWithValue }) => {
  try {
    const res = await cartService.addToCart(productId, quantity);
    console.log("Backend addToCart response:", res.data);
    return res.data?.data?.cart;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const updateCartItem = createAsyncThunk<
  Cart,
  { itemId: string; quantity: number },
  { rejectValue: string }
>("cart/update", async ({ itemId, quantity }, { rejectWithValue }) => {
  try {
    const res = await cartService.updateCartItem(itemId, quantity);
    return res.data?.data?.cart;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const removeFromCart = createAsyncThunk<
  Cart,
  string,
  { rejectValue: string }
>("cart/remove", async (itemId, { rejectWithValue }) => {
  try {
    const res = await cartService.removeFromCart(itemId);
    return res.data?.data?.cart;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const clearCart = createAsyncThunk<Cart, void, { rejectValue: string }>(
  "cart/clear",
  async (_, { rejectWithValue }) => {
    try {
      const res = await cartService.clearCart();
      return res.data?.data?.cart;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message ?? err.message);
    }
  }
);

export const syncUserCart = createAsyncThunk<
  Cart,
  { items: Array<{ productId: string; quantity: number }> },
  { rejectValue: string }
>("cart/sync", async ({ items }, { rejectWithValue }) => {
  try {
    const res = await cartService.syncCart(items);
    return res.data?.data?.cart;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart(state, action: PayloadAction<Cart>) {
      state.cart = action.payload;
    },
    clearCartState(state) {
      state.cart = null;
      state.error = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchCart
      .addCase(fetchCart.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchCart.fulfilled, (s, a) => {
        s.isLoading = false;
        s.cart = a.payload;
        console.log("Cart fetched:", a.payload);
      })
      .addCase(fetchCart.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch cart";
      })

      // addToCart
      .addCase(addToCart.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(addToCart.fulfilled, (s, a) => {
        s.isLoading = false;
        s.cart = a.payload;
        console.log("Cart slice updated:", s.cart);
      })
      .addCase(addToCart.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to add to cart";
      })

      // updateCartItem
      .addCase(updateCartItem.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(updateCartItem.fulfilled, (s, a) => {
        s.isLoading = false;
        s.cart = a.payload;
      })
      .addCase(updateCartItem.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to update item";
      })

      // removeFromCart
      .addCase(removeFromCart.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(removeFromCart.fulfilled, (s, a) => {
        s.isLoading = false;
        s.cart = a.payload;
      })
      .addCase(removeFromCart.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to remove item";
      })

      // clearCart
      .addCase(clearCart.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(clearCart.fulfilled, (s, a) => {
        s.isLoading = false;
        s.cart = a.payload;
      })
      .addCase(clearCart.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to clear cart";
      })

      // sync
      .addCase(syncUserCart.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(syncUserCart.fulfilled, (s, a) => {
        s.isLoading = false;
        s.cart = a.payload;
        s.lastSyncedAt = new Date().toISOString();
      })
      .addCase(syncUserCart.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to sync cart";
      });
  },
});

export const { setCart, clearCartState } = cartSlice.actions;
export default cartSlice.reducer;
export type { CartState };


