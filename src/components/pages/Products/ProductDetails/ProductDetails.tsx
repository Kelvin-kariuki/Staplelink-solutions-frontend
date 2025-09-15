import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import { ProductTabs } from "./ProductTabs";
import { ServiceInfo } from "./ServiceInfo";
import { ProductFeatures } from "./ProductFeatures";
import { ProductActions } from "./ProductActions";
import { QuantitySelector } from "./QuantitySelector";
import { ProductHeader } from "./ProductHeader";
import { ProductImageGallery } from "./ProductImageGallery";
import { useProductDetails } from "@/components/hooks/useProductDetails";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import { addToCart } from "@/components/store/slices/cartSlice";
import {
  deleteProduct,
  fetchProductById,
  updateProduct,
} from "@/components/store/slices/productsSlice";
import { useAuth } from "@/components/hooks/useAuth";
import { toast } from "sonner";
import DeleteModal from "@/components/Reusable/DeleteModal";
import type { UpdateProductFormData } from "../types";

const ProductDetails: React.FC = ({}) => {
  const { isDarkMode } = useTheme();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { productId } = useParams<{ productId: string }>();
  const cart = useAppSelector((state) => state.cart.cart);
  const cartItems = cart?.items ?? [];
  const isItemInCart = productId
    ? cartItems.some((item) => item.product.id === productId)
    : false;

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const {
    product,
    quantity,
    selectedImage,
    activeTab,
    isLoading,
    error,
    setSelectedImage,
    setActiveTab,
    handleIncrementQuantity,
    handleDecrementQuantity,
  } = useProductDetails(productId);

  // Image utility functions.
  const getImageUrl = (imageName: string) => {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
    return `${API_URL}/public/img/products/${imageName}`;
  };

  const getProductImages = () => {
    if (product?.images && product.images.length > 0) {
      return product.images.map((imageName: string) => getImageUrl(imageName));
    }
    // Fallback images if no images from API
    return [
      "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=600",
    ];
  };

  const getProductFeatures = () => {
    if (product?.description && product.description.includes("•")) {
      const features = product.description
        .split("•")
        .slice(1) // Skip the first part before the first bullet
        .map((feature) => feature.trim().split("\n")[0])
        .filter((feature) => feature.length > 0 && feature.length < 100);

      if (features.length > 0) {
        return features;
      }
    }

    // Hardcoded features as fallback
    return [
      "KRA Compliant",
      "Thermal Printer",
      "Android OS",
      "Cloud Connectivity",
      "Barcode Scanner",
      "Multi-payment Support",
    ];
  };

  // Loading state.
  if (isLoading) {
    return (
      <div
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        } py-8 flex items-center justify-center`}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p
            className={`text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}
          >
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  // Error state.
  if (error) {
    return (
      <div
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        } py-8`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(ROUTES.PRODUCTS_LIST)}
            className={`flex items-center space-x-2 mb-6 ${
              isDarkMode
                ? "text-gray-300 hover:text-white"
                : "text-gray-600 hover:text-gray-900"
            } transition-colors`}
          >
            <ArrowLeft size={20} />
            <span>Back to Shop</span>
          </button>
          <div className="text-center">
            <div className={`text-red-500 text-6xl mb-4`}>⚠️</div>
            <h2
              className={`text-2xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Error Loading Product
            </h2>
            <p
              className={`text-lg mb-6 ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        } py-8`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(ROUTES.PRODUCTS_LIST)}
            className={`flex items-center space-x-2 mb-6 ${
              isDarkMode
                ? "text-gray-300 hover:text-white"
                : "text-gray-600 hover:text-gray-900"
            } transition-colors`}
          >
            <ArrowLeft size={20} />
            <span>Back to Shop</span>
          </button>
          <div className="text-center">
            <div className={`text-gray-400 text-6xl mb-4`}>📦</div>
            <h2
              className={`text-2xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Product Not Found
            </h2>
            <p
              className={`text-lg mb-6 ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              The product you're looking for doesn't exist or has been removed.
            </p>
            <button
              onClick={() => navigate(ROUTES.PRODUCTS_LIST)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
            >
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!product.inStock) {
      toast.error("Product is out of stock");
      return;
    }
    try {
      dispatch(addToCart({ productId: product.id, quantity }));
      toast.success("Product added to cart successfully!");
    } catch (error) {
      toast.error("Failed to add item to cart");
      console.error("Error adding to cart:", error);
    }
  };

  const handleRefetchProduct = async () => {
    if (!productId) return;

    try {
      await dispatch(fetchProductById(productId)).unwrap();
    } catch (error) {
      console.error("Error refetching product:", error);
      toast.error("Failed to refresh product data");
    }
  };

  // Handle opening edit modal
  const handleOpenEditModal = () => {
    setEditModalOpen(true);
  };

  // Handle closing edit modal
  const handleCloseEditModal = () => {
    setEditModalOpen(false);
    setIsUpdating(false);
  };

  const onGoBackToProducts = () => {
    navigate(ROUTES.PRODUCTS_LIST);
  };

  const handleUpdateProduct = async (data: UpdateProductFormData) => {
    if (!productId) return;

    setIsUpdating(true);

    try {
      await dispatch(updateProduct({ id: productId, product: data })).unwrap();

      await handleRefetchProduct();

      toast.success("Product updated successfully!");
      handleCloseEditModal();
    } catch (error: any) {
      toast.error("Failed to update product", {
        description: error || "Please try again",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleOpenDeleteModal = () => {
    setDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setDeleteModalOpen(false);
    setIsDeleting(false);
  };

  const handleConfirmDelete = async () => {
    if (!productId) return;

    setIsDeleting(true);

    try {
      await dispatch(deleteProduct(productId)).unwrap();

      toast.success("Product deleted successfully!");
      handleCloseDeleteModal();

      // Navigate back to products list
      navigate(ROUTES.PRODUCTS_LIST);
    } catch (error: any) {
      toast.error("Failed to delete product", {
        description: error || "Please try again",
      });
      setIsDeleting(false);
    }
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-4`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onGoBackToProducts}
          className={`flex items-center space-x-2 mb-6 ${
            isDarkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-600 hover:text-gray-900"
          } transition-colors`}
        >
          <ArrowLeft size={20} />
          <span>Back to Shop</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <ProductImageGallery
            images={getProductImages()}
            selectedImage={selectedImage}
            onImageSelect={setSelectedImage}
            productName={product.name}
            isDarkMode={isDarkMode}
          />

          {/* Product Info */}
          <div>
            <ProductHeader product={product} isDarkMode={isDarkMode} />

            {/* Quantity and Add to Cart */}
            <div className="mb-8">
              <QuantitySelector
                quantity={quantity}
                onIncrement={handleIncrementQuantity}
                onDecrement={handleDecrementQuantity}
                isDarkMode={isDarkMode}
              />

              <ProductActions
                product={product}
                quantity={quantity}
                onAddToCart={handleAddToCart}
                onOpenEditModal={handleOpenEditModal}
                onOpenDeleteModal={handleOpenDeleteModal}
                onUpdateProduct={handleUpdateProduct}
                isAdmin={isAdmin}
                isItemInCart={isItemInCart}
                editModalOpen={editModalOpen}
                setEditModalOpen={setEditModalOpen}
                isUpdating={isUpdating}
                isDarkMode={isDarkMode}
              />
            </div>

            {/* Features */}
            <ProductFeatures
              features={getProductFeatures()}
              isDarkMode={isDarkMode}
            />

            {/* Service Info */}
            <ServiceInfo isDarkMode={isDarkMode} />
          </div>
        </div>

        {/* Product Details Tabs */}
        <ProductTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          product={{
            ...product,
            reviews: Array.isArray(product.reviews) ? product.reviews : [],
          }}
          isDarkMode={isDarkMode}
        />
      </div>

      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        itemName={product.name}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default ProductDetails;
