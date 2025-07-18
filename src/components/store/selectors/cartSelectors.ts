import type { RootState } from "../store";

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) => state.cart.total;
export const selectCartItemCount = (state: RootState) => state.cart.itemCount;
export const selectCartIsLoading = (state: RootState) => state.cart.isLoading;
export const selectCartError = (state: RootState) => state.cart.error;

// Check if item is in cart
export const selectIsItemInCart = (state: RootState, itemId: string) =>
  state.cart.items.some((item) => item.id === itemId);

// Get specific item from cart
export const selectCartItem = (state: RootState, itemId: string) =>
  state.cart.items.find((item) => item.id === itemId);

// Get quantity of specific item in cart (0 if not in cart)
export const selectCartItemQuantity = (state: RootState, itemId: string) =>
  state.cart.items.find((item) => item.id === itemId)?.quantity || 0;
