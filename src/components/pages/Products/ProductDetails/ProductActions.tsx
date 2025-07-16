import React from "react";
import { ShoppingCart } from "lucide-react";

interface ProductActionsProps {
  product: any;
  quantity: number;
  onAddToCart: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isAdmin: boolean;
}

export const ProductActions: React.FC<ProductActionsProps> = ({
  product,
  // quantity,
  onAddToCart,
  onEdit,
  onDelete,
  isAdmin,
}) => {
  return (
    <div className="flex space-x-4">
      <button
        onClick={onAddToCart}
        disabled={!product.inStock}
        className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-lg text-md font-semibold transition-colors ${
          product.inStock
            ? "bg-blue-600 hover:bg-blue-700 text-white"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        <ShoppingCart size={20} className="text-md" />
        <span>Add to Cart</span>
      </button>

      {isAdmin && (
        <div className="flex space-x-2">
          <button
            onClick={onEdit}
            className="bg-yellow-600 text-white text-md px-4 py-3 rounded-lg hover:bg-yellow-700 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="bg-red-600 text-white text-md px-4 py-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};
