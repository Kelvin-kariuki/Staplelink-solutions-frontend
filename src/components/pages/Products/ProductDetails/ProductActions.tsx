import React, { useState } from "react";
import { Check, Loader2, ShoppingCart } from "lucide-react";
import EditProductForm from "../forms/EditProductForm";
import type { UpdateProductFormData } from "../types";
import ProductDialog from "@/components/Reusable/ProductDialog";

interface ProductActionsProps {
  product: any;
  quantity: number;
  onAddToCart: () => void;
  onOpenEditModal: () => void;
  onOpenDeleteModal: () => void;
  onUpdateProduct: (data: UpdateProductFormData) => Promise<void>;
  isAdmin: boolean;
  isItemInCart?: boolean;
  editModalOpen: boolean;
  setEditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isUpdating: boolean;
  isDarkMode: boolean;
}

export const ProductActions: React.FC<ProductActionsProps> = ({
  product,
  quantity,
  onAddToCart,
  onOpenEditModal,
  onOpenDeleteModal,
  onUpdateProduct,
  isAdmin,
  isItemInCart = false,
  editModalOpen,
  setEditModalOpen,
  isUpdating,
}) => {
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCartClick = async () => {
    setIsAddingToCart(true);
    try {
      await onAddToCart();
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
  };

  const handleSubmitEdit = async (data: UpdateProductFormData) => {
    try {
      await onUpdateProduct(data);
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  //When item is in Cart.
  if (isItemInCart) {
    return (
      <>
        <div className="flex space-x-4">
          <div className="flex-1 flex items-center justify-center py-3 px-6 rounded-lg bg-green-100 text-green-800 font-semibold">
            <Check size={20} className="mr-2" />
            <span>In Cart ({quantity})</span>
          </div>

          {isAdmin && (
            <div className="flex space-x-2">
              <button
                onClick={onOpenEditModal}
                disabled={isUpdating}
                className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                  isUpdating
                    ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                    : "bg-yellow-600 hover:bg-yellow-700 text-white"
                }`}
              >
                {isUpdating ? (
                  <>
                    <Loader2 size={16} className="animate-spin inline mr-1" />
                    Updating...
                  </>
                ) : (
                  "Edit"
                )}
              </button>
              <button
                onClick={onOpenDeleteModal}
                disabled={isUpdating}
                className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                  isUpdating
                    ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
              >
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Edit Modal */}
        <ProductDialog
          isOpen={editModalOpen}
          onClose={handleCloseEditModal}
          title="Edit Product"
          maxWidth="2xl"
        >
          <EditProductForm
            product={product}
            onSubmit={handleSubmitEdit}
            onCancel={handleCloseEditModal}
            isLoading={isUpdating}
          />
        </ProductDialog>
      </>
    );
  }

  //When product not in cart.
  const getAddToCartButtonContent = () => {
    if (isAddingToCart) {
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

  const getAddToCartButtonStyles = () => {
    if (!product.inStock) {
      return "bg-gray-300 text-gray-500 cursor-not-allowed";
    }

    if (isAddingToCart) {
      return "bg-blue-400 text-white cursor-not-allowed";
    }

    return "bg-blue-600 hover:bg-blue-700 text-white";
  };

  return (
    <>
      <div className="flex space-x-4">
        <button
          onClick={handleAddToCartClick}
          disabled={!product.inStock || isAddingToCart}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-lg text-md font-semibold transition-colors ${getAddToCartButtonStyles()}`}
        >
          {getAddToCartButtonContent()}
        </button>

        {isAdmin && (
          <div className="flex space-x-2">
            <button
              onClick={onOpenEditModal}
              disabled={isUpdating}
              className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                isUpdating
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-yellow-600 hover:bg-yellow-700 text-white"
              }`}
            >
              {isUpdating ? (
                <>
                  <Loader2 size={16} className="animate-spin inline mr-1" />
                  Updating...
                </>
              ) : (
                "Edit"
              )}
            </button>
            <button
              onClick={onOpenDeleteModal}
              disabled={isUpdating}
              className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                isUpdating
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-red-600 hover:bg-red-700 text-white"
              }`}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <ProductDialog
        isOpen={editModalOpen}
        onClose={handleCloseEditModal}
        title="Edit Product"
        maxWidth="2xl"
      >
        <EditProductForm
          product={product}
          onSubmit={handleSubmitEdit}
          onCancel={handleCloseEditModal}
          isLoading={isUpdating}
        />
      </ProductDialog>
    </>
  );
};
