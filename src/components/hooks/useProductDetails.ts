import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { mockProducts } from "@/components/data/mockProducts";

export const useProductDetails = (propProductId?: string) => {
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [searchParams] = useSearchParams();

  const productId = searchParams.get("id") || propProductId;

  useEffect(() => {
    if (productId) {
      const foundProduct = mockProducts.find((p) => p.id === productId);
      setProduct(foundProduct);
    }
  }, [productId]);

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return {
    product,
    quantity,
    selectedImage,
    activeTab,
    setSelectedImage,
    setActiveTab,
    incrementQuantity,
    decrementQuantity,
  };
};
