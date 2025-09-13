import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { mockProducts } from "@/components/data/mockProducts";
import { updateCartItem } from "../store/slices/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export const useProductDetails = (propProductId?: string) => {
  const [product, setProduct] = useState<any>(null);
  const [localQuantity, setLocalQuantity] = useState(1); // For when item is NOT in cart
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [searchParams] = useSearchParams();

  const dispatch = useAppDispatch();
  const productId = searchParams.get("id") || propProductId;

  // Get cart state
  const cart = useAppSelector((state) => state.cart.cart);
  const cartQuantity =
    cart?.items.find((i) => i.id === productId)?.quantity ?? 0;
  const isInCart = cart?.items.some((i) => i.id === productId) ?? false;

  useEffect(() => {
    if (productId) {
      const foundProduct = mockProducts.find((p) => p.id === productId);
      setProduct(foundProduct);
    }
  }, [productId]);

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
    setSelectedImage,
    setActiveTab,
    handleIncrementQuantity,
    handleDecrementQuantity,
    isInCart,
  };
};
