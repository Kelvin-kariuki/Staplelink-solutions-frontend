import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import { updateCartItem } from "@/components/store/slices/cartSlice";

export const useProductQuantity = (productId: string) => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart.cart);

  const cartItem = cart?.items.find((i) => i.id === productId);
  const isInCart = !!cartItem;
  const cartQuantity = cartItem?.quantity ?? 0;

  const [localQuantity, setLocalQuantity] = useState(1);

  const quantity = isInCart ? cartQuantity : localQuantity;

  const increment = () => {
    if (isInCart) {
      dispatch(
        updateCartItem({ itemId: productId, quantity: cartQuantity + 1 })
      );
    } else {
      setLocalQuantity((q) => q + 1);
    }
  };

  const decrement = () => {
    if (isInCart) {
      dispatch(
        updateCartItem({
          itemId: productId,
          quantity: Math.max(1, cartQuantity - 1),
        })
      );
    } else {
      setLocalQuantity((q) => Math.max(1, q - 1));
    }
  };

  return { quantity, increment, decrement, isInCart };
};
