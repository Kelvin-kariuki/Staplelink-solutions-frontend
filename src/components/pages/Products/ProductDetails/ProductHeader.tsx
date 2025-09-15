import React from "react";
import { Heart, Share2, Star, CheckCircle } from "lucide-react";

interface ProductHeaderProps {
  product: {
    id: string;
    name: string;
    category?: string;
    price: number;
    ratingsAverage?: number;
    reviews?: number;
    inStock: boolean;
    stockQuantity?: number;
  };
  isDarkMode: boolean;
}

export const ProductHeader: React.FC<ProductHeaderProps> = ({
  product,
  isDarkMode,
}) => {
  // Safely format price
  const formatPrice = (price: number) => {
    return typeof price === "number" && !isNaN(price)
      ? price.toLocaleString()
      : "0";
  };

  return (
    <div>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1
            className={`text-3xl leading-tightest font-bold ${
              isDarkMode ? "text-white" : "text-gray-900"
            } mb-2`}
          >
            {product.name}
          </h1>
          <p
            className={`text-lg leading-comfy ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {product.category}
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            className={`p-2 rounded-md ${
              isDarkMode
                ? "bg-gray-800 text-gray-300 hover:text-white"
                : "bg-gray-100 text-gray-600 hover:text-gray-900"
            } transition-colors`}
            aria-label="Add to favorites"
          >
            <Heart size={25} />
          </button>
          <button
            className={`p-2 rounded-md ${
              isDarkMode
                ? "bg-gray-800 text-gray-300 hover:text-white"
                : "bg-gray-100 text-gray-600 hover:text-gray-900"
            } transition-colors`}
            aria-label="Share product"
          >
            <Share2 size={25} />
          </button>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center mb-6">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={20}
              className={`${
                i < Math.floor(product.ratingsAverage || 0)
                  ? "text-yellow-400 fill-current"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>
        <span
          className={`ml-2 text-md leading-comfy ${
            isDarkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {product.ratingsAverage ? product.ratingsAverage.toFixed(1) : "0.0"} (
          {product.reviews || 0} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="mb-6">
        <span className="text-4xl leading-tightest font-bold text-blue-600">
          KSh {formatPrice(product.price)}
        </span>
        <div
          className={`mt-2 text-lg flex items-center ${
            product.inStock ? "text-green-500" : "text-red-600"
          }`}
        >
          <CheckCircle size={16} className="mr-1" />
          {product.inStock
            ? `In Stock (${product.stockQuantity || 0} available)`
            : "Out of Stock"}
        </div>
      </div>
    </div>
  );
};
