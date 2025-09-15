import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import {
  updateCartItem,
  removeFromCart,
} from "@/components/store/slices/cartSlice";
import { toast } from "sonner";

export const useProductQuantity = (productId: string) => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart.cart);

  // Find cart item by product ID (not cart item ID)
  const cartItem = cart?.items.find((item) => item.product.id === productId);
  const isInCart = !!cartItem;
  const cartQuantity = cartItem?.quantity ?? 0;

  const [localQuantity, setLocalQuantity] = useState(1);
  const [isUpdating, setIsUpdating] = useState(false);

  // Return cart quantity if item is in cart, otherwise local quantity
  const quantity = isInCart ? cartQuantity : localQuantity;

  const increment = async () => {
    if (isInCart && cartItem) {
      setIsUpdating(true);
      try {
        // Use cart item _id for the update operation
        await dispatch(
          updateCartItem({ itemId: cartItem._id, quantity: cartQuantity + 1 })
        ).unwrap();
      } catch (error: any) {
        toast.error("Failed to update quantity", {
          description: error || "Please try again",
        });
      } finally {
        setIsUpdating(false);
      }
    } else {
      // If not in cart, just update local state
      setLocalQuantity((q) => q + 1);
    }
  };

  const decrement = async () => {
    if (isInCart && cartItem) {
      setIsUpdating(true);
      try {
        if (cartQuantity > 1) {
          // Use cart item _id for the update operation
          await dispatch(
            updateCartItem({ itemId: cartItem._id, quantity: cartQuantity - 1 })
          ).unwrap();
        } else {
          // Remove item if quantity would go to 0
          await dispatch(removeFromCart(cartItem._id)).unwrap();
          toast.success("Item removed from cart");
        }
      } catch (error: any) {
        toast.error("Failed to update quantity", {
          description: error || "Please try again",
        });
      } finally {
        setIsUpdating(false);
      }
    } else {
      // If not in cart, just update local state (minimum 1)
      setLocalQuantity((q) => Math.max(1, q - 1));
    }
  };

  const reset = () => {
    setLocalQuantity(1);
  };

  return {
    quantity,
    increment,
    decrement,
    isInCart,
    isUpdating,
    reset,
    cartItem,
  };
};
