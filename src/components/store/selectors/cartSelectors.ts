// import type { CartState } from "../slices/cartSlice";

// // Selector functions now take the slice state directly
// export const selectCart = (state: { cart: CartState }) => state.cart.cart;

// export const selectCartItems = (state: { cart: CartState }) =>
//   state.cart.cart?.items ?? [];

// export const selectCartTotals = (state: { cart: CartState }) => ({
//   subTotal: state.cart.cart?.subTotal ?? 0,
//   totalItems: state.cart.cart?.totalItems ?? 0,
// });

// export const selectCartIsLoading = (state: { cart: CartState }) =>
//   state.cart.isLoading;

// export const selectCartError = (state: { cart: CartState }) => state.cart.error;

// export const selectCartItemQuantity = (
//   state: { cart: CartState },
//   productId: string
// ) => {
//   const item = state.cart.cart?.items.find((i) => i.id === productId);
//   return item?.quantity ?? 0;
// };

// export const selectIsItemInCart = (
//   state: { cart: CartState },
//   productId: string
// ) => {
//   return state.cart.cart?.items.some((i) => i.id === productId) ?? false;
// };
