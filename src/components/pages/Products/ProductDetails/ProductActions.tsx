import React, { useState } from "react";
import { Check, Loader2, ShoppingCart } from "lucide-react";
import FormModal from "@/components/Reusable/FormModal";
import NewProductForm from "../forms/NewProductForm";
import { toast } from "sonner";
import type { NewProductFormData } from "../types";

interface ProductActionsProps {
  product: any;
  quantity: number;
  onAddToCart: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onConfirmDelete?: () => void;
  onCloseDeleteModal?: () => void;
  isAdmin: boolean;
  isLoading?: boolean;
  isItemInCart?: boolean;
  modalOpen?: boolean;
  setModalOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ProductActions: React.FC<ProductActionsProps> = ({
  product,
  quantity,
  modalOpen,
  setModalOpen,
  onAddToCart,
  onEdit,
  onDelete,
  onConfirmDelete,
  onCloseDeleteModal,
  isAdmin,
  isLoading = false,
  isItemInCart = false,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);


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

  const handleCloseModal = () => {
    if (setModalOpen) {
      setModalOpen(false);
    }
    setIsSubmitting(false);
  };

  const handleSubmitProduct = async (data: NewProductFormData) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Here you would typically make an API call to save the product
      console.log("Submitting product:", data);

      // Show success message
      toast.success("Success!", {
        description: "Product has been updated successfully",
      });

      // Close modal
      handleCloseModal();

      // Optionally refresh the product list or add to local state
      // You might want to refetch products or update your state here
    } catch (error) {
      toast.error("Error", {
        description: "Failed to update product. Please try again.",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <>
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
      <FormModal
        isOpen={modalOpen ?? false}
        onClose={handleCloseModal}
        title="Edit Product"
        onSubmit={() => handleSubmitProduct}
        isLoading={isSubmitting}
      >
        <NewProductForm
          onSubmit={handleSubmitProduct}
          isLoading={isSubmitting}
          title=""
        />
      </FormModal>
   
    </>
  );
};
