import React from "react";
import { Star, ShoppingCart, Eye, Edit, Trash2 } from "lucide-react";
import { useCart } from "@/components/contexts/CartContext";
import { useAuth } from "@/components/contexts/AuthContext";
import type { Product } from "../types";
import { useToast } from "@/components/ui/Toaster";
import { useTheme } from "@/components/contexts/ThemeContext";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  showAdminControls?: boolean;
  onEdit?: (product: Product) => void;
  onDelete: (productId: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showAdminControls = false,
}) => {
  const { addToCart } = useCart();
  const { isDarkMode } = useTheme();
  const addToast = (type: string, message: string) => useToast(type, message);
  const { user } = useAuth();

  const handleAddToCart = () => {
    if (!product.inStock) {
      addToast("error", "Product is out of stock");
      return;
    }
    addToCart(product);
    addToast("success", "Product added to cart");
  };

  const handleUpdate = () => {
    addToast("info", "Product update feature coming soon");
  };

  const handleDelete = () => {
    addToast("info", "Product delete feature coming soon");
  };

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105`}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2">
          <span
            className={`px-2 py-1 text-xs font-semibold rounded-full ${
              product.inStock
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
            }`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={`${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span
            className={`ml-2 text-sm ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {product.rating}
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            KSh {product.price.toLocaleString()}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full sm:flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              product.inStock
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>

          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <Eye className="h-4 w-4" />
              View
            </Button>

            {showAdminControls && user?.role === "admin" && (
              <>
                <Button
                  onClick={handleUpdate}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  onClick={handleDelete}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
