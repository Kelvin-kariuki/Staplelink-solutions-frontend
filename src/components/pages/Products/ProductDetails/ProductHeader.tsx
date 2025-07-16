import React from "react";
import { Heart, Share2, Star, CheckCircle } from "lucide-react";

interface ProductHeaderProps {
  product: any;
  isDarkMode: boolean;
}

export const ProductHeader: React.FC<ProductHeaderProps> = ({
  product,
  isDarkMode,
}) => {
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
          >
            <Heart size={25} />
          </button>
          <button
            className={`p-2 rounded-md ${
              isDarkMode
                ? "bg-gray-800 text-gray-300 hover:text-white"
                : "bg-gray-100 text-gray-600 hover:text-gray-900"
            } transition-colors`}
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
                i < Math.floor(product.rating)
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
          {product.rating} ({product.reviews} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="mb-6">
        <span className="text-4xl leading-tightest font-bold text-blue-600">
          KSh {product.price.toLocaleString()}
        </span>
        <div
          className={`mt-2 text-lg ${
            product.inStock ? "text-green-500" : "text-red-600"
          }`}
        >
          <CheckCircle size={16} className="inline mr-1" />
          {product.inStock ? "In Stock" : "Out of Stock"}
        </div>
      </div>
    </div>
  );
};
