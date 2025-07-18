import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { mockProducts } from "@/components/data/mockProducts";
import { increment, decrement } from "../store/slices/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectCartItemQuantity, selectIsItemInCart } from "../store/selectors/cartSelectors";

export const useProductDetails = (propProductId?: string) => {
  const [product, setProduct] = useState<any>(null);
  const [localQuantity, setLocalQuantity] = useState(1); // For when item is NOT in cart
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [searchParams] = useSearchParams();

  const dispatch = useAppDispatch();
  const productId = searchParams.get("id") || propProductId;
  
  // Get cart state
  const cartQuantity = useAppSelector(state => selectCartItemQuantity(state, productId || ''));
  const isInCart = useAppSelector(state => selectIsItemInCart(state, productId || ''));

  useEffect(() => {
    if (productId) {
      const foundProduct = mockProducts.find((p) => p.id === productId);
      setProduct(foundProduct);
    }
  }, [productId]);

  const handleIncrementQuantity = () => {
    if (productId) {
      if (isInCart) {
        // If in cart, use Redux action
        dispatch(increment(productId));
      } else {
        // If not in cart, use local state
        setLocalQuantity(prev => prev + 1);
      }
    }
  };

  const handleDecrementQuantity = () => {
    if (productId) {
      if (isInCart) {
        // If in cart, use Redux action
        dispatch(decrement(productId));
      } else {
        // If not in cart, use local state
        setLocalQuantity(prev => Math.max(1, prev - 1));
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