import React from "react";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import { useCart } from "@/components/contexts/CartContext";
import { useAuth } from "@/components/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import { ProductTabs } from "./ProductTabs";
import { ServiceInfo } from "./ServiceInfo";
import { ProductFeatures } from "./ProductFeatures";
import { ProductActions } from "./ProductActions";
import { QuantitySelector } from "./QuantitySelector";
import { ProductHeader } from "./ProductHeader";
import { ProductImageGallery } from "./ProductImageGallery";
import { useProductDetails } from "@/components/hooks/useProductDetails";

interface ProductDetailsProps {
  productId: string;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({
  productId: propProductId,
}) => {
  const { isDarkMode } = useTheme();
  const { addToCart } = useCart();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  const {
    product,
    quantity,
    selectedImage,
    activeTab,
    setSelectedImage,
    setActiveTab,
    incrementQuantity,
    decrementQuantity,
  } = useProductDetails(propProductId);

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
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: "",
        inStock: false,
        description: "",
        rating: 0,
        reviews: 0,
      });
    }
  };

  const handleEdit = () => {
    console.log("Edit product functionality would be implemented here");
  };

  const handleDelete = () => {
    console.log("Delete product functionality would be implemented here");
  };

  const onGoBackToProducts = () => {
    navigate(ROUTES.PRODUCTS_LIST);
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
                onIncrement={incrementQuantity}
                onDecrement={decrementQuantity}
                isDarkMode={isDarkMode}
              />

              <ProductActions
                product={product}
                quantity={quantity}
                onAddToCart={handleAddToCart}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isAdmin={isAdmin}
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
    </div>
  );
};

export default ProductDetails;
