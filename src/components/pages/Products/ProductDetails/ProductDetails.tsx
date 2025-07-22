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
import type { CartItem } from "../../Cart/cart.types";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import { addToCart, setError } from "@/components/store/slices/cartSlice";
import {
  selectCartIsLoading,
  selectIsItemInCart,
} from "@/components/store/selectors/cartSelectors";
import { useAuth } from "@/components/hooks/useAuth";
import { toast } from "sonner";
import DeleteModal from "@/components/Reusable/DeleteModal";

const ProductDetails: React.FC = ({}) => {
  const { isDarkMode } = useTheme();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { productId } = useParams<{ productId: string }>();
  const isLoading = useAppSelector(selectCartIsLoading);
  const isItemInCart = useAppSelector((state) =>
    selectIsItemInCart(state, productId || "")
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    product,
    quantity,
    selectedImage,
    activeTab,
    setSelectedImage,
    setActiveTab,
    handleIncrementQuantity,
    handleDecrementQuantity,
  } = useProductDetails(productId);

  if (!product) {
    return (
      <div
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        } py-8`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className={`text-center ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Product not found
          </p>
        </div>
      </div>
    );
  }

  const productImages = [
    product.image,
    "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=600",
  ];

  const handleAddToCart = () => {
    if (!product.inStock) {
      console.warn("error", "Product is out of stock");
      return;
    }
    const cartItem: CartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    };

    try {
      dispatch(addToCart(cartItem));
      // You can add toast notification here
      console.log("success", "Product added to cart");
    } catch (error) {
      dispatch(setError("Failed to add item to cart"));
      console.error("Error adding to cart:", error);
    }
  };

  const handleEdit = () => {
    setModalOpen(true);
    console.log("Edit product functionality would be implemented here");
  };

  const onGoBackToProducts = () => {
    navigate(ROUTES.PRODUCTS_LIST);
  };

  const handleDelete = () => {
    setDeleteModal(true);
    console.log("info", "Product delete feature coming soon");
  };

  const handleCloseDeleteModal = () => {
    setDeleteModal(false);
    setIsDeleting(false);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);

    try {
      // Call the onDelete function from state.

      toast.success("Success!", {
        description: "Product has been deleted successfully",
      });

      handleCloseDeleteModal();
    } catch (error) {
      toast.error("Error", {
        description: "Failed to delete product. Please try again.",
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
            images={productImages}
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
                modalOpen={modalOpen}
                setModalOpen={setModalOpen}
                onAddToCart={handleAddToCart}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onConfirmDelete={handleConfirmDelete}
                onCloseDeleteModal={handleCloseDeleteModal}
                isAdmin={isAdmin}
                isLoading={isLoading}
                isItemInCart={isItemInCart}
              />
            </div>

            {/* Features */}
            <ProductFeatures
              features={product?.features}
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
          product={product}
          isDarkMode={isDarkMode}
        />
      </div>
      <DeleteModal
        isOpen={deleteModal}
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
