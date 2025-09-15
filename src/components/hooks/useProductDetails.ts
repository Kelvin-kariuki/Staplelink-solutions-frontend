import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { updateCartItem } from "../store/slices/cartSlice";
import {
  fetchProductById,
  clearSelectedProduct,
} from "../store/slices/productsSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export const useProductDetails = (propProductId?: string) => {
  const [localQuantity, setLocalQuantity] = useState(1); // For when item is NOT in cart
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [searchParams] = useSearchParams();

  const dispatch = useAppDispatch();
  const productId = searchParams.get("id") || propProductId;

  // Get product state from Redux
  const {
    selectedProduct: product,
    isLoading,
    error,
  } = useAppSelector((state) => state.products);

  // Get cart state
  const cart = useAppSelector((state) => state.cart.cart);
  const cartQuantity =
    cart?.items.find((i) => i.id === productId)?.quantity ?? 0;
  const isInCart = cart?.items.some((i) => i.id === productId) ?? false;

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }

    // Cleanup: clear selected product when component unmounts or productId changes.
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [productId, dispatch]);

  // Reset selected image when product changes
  useEffect(() => {
    if (product) {
      setSelectedImage(0);
    }
  }, [product]);

  const handleIncrementQuantity = () => {
    if (productId) {
      if (isInCart) {
        dispatch(
          updateCartItem({ itemId: productId, quantity: cartQuantity + 1 })
        );
      } else {
        setLocalQuantity((prev) => prev + 1);
      }
    }
  };

  const handleDecrementQuantity = () => {
    if (productId) {
      if (isInCart) {
        dispatch(
          updateCartItem({
            itemId: productId,
            quantity: Math.max(1, cartQuantity - 1),
          })
        );
      } else {
        setLocalQuantity((prev) => Math.max(1, prev - 1));
      }
    }
  };

  return {
    product,
    quantity: isInCart ? cartQuantity : localQuantity, // Return appropriate quantity
    selectedImage,
    activeTab,
    isLoading,
    error,
    setSelectedImage,
    setActiveTab,
    handleIncrementQuantity,
    handleDecrementQuantity,
    isInCart,
  };
};
