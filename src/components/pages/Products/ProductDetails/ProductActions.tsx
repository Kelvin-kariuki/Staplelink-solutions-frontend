import React from "react";
import { Check, Loader2, ShoppingCart } from "lucide-react";

interface ProductActionsProps {
  product: any;
  quantity: number;
  onAddToCart: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isAdmin: boolean;
  isLoading?: boolean;
  isItemInCart?: boolean;
}

export const ProductActions: React.FC<ProductActionsProps> = ({
  product,
  quantity,
  onAddToCart,
  onEdit,
  onDelete,
  isAdmin,
  isLoading = false,
  isItemInCart = false,
}) => {
  //If item is in cart, do not show the add to cart button.
  if (isItemInCart) {
    return (
      <div className="flex space-x-4">
        <div className="flex-1 flex items-center justify-center py-3 px-6 rounded-lg bg-green-100 text-green-800 font-semibold">
          <Check size={20} className="mr-2" />
          <span>In Cart ({quantity})</span>
        </div>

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
  }

  // Regular add to cart button when item is not in cart
  const getButtonContent = () => {
    if (isLoading) {
      return (
        <>
          <Loader2 size={20} className="animate-spin" />
          <span>Adding...</span>
        </>
      );
    }

    return (
      <>
        <ShoppingCart size={20} />
        <span>Add to Cart ({quantity})</span>
      </>
    );
  };

  const getButtonStyles = () => {
    if (!product.inStock) {
      return "bg-gray-300 text-gray-500 cursor-not-allowed";
    }

    return "bg-blue-600 hover:bg-blue-700 text-white";
  };

  return (
    <div className="flex space-x-4">
      <button
        onClick={onAddToCart}
        disabled={!product.inStock || isLoading}
        className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-lg text-md font-semibold transition-colors ${getButtonStyles()}`}
      >
        {getButtonContent()}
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
