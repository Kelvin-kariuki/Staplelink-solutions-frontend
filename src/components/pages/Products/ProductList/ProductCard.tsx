// import React, { useState } from "react";
// import { Star, ShoppingCart, Eye, Edit, Trash2 } from "lucide-react";
// import type { NewProductFormData, Product } from "../types";
// import { useTheme } from "@/components/contexts/ThemeContext";
// import { Button } from "@/components/ui/button";
// import { useAppDispatch } from "@/components/store/hooks";
// import { ROUTES } from "@/components/routes/routeConstants";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "@/components/hooks/useAuth";
// import { toast } from "sonner";
// import FormModal from "@/components/Reusable/FormModal";
// import NewProductForm from "../forms/NewProductForm";
// import DeleteModal from "@/components/Reusable/DeleteModal";

// interface ProductCardProps {
//   product: Product;
//   showAdminControls?: boolean;
//   quantity: number;
//   onIncrement?: () => void;
//   onDecrement?: () => void;
//   onAddToCart?: () => void;
//   onViewProduct?: () => void;
//   onEdit?: () => void;
//   onDelete?: () => void;
// }

// const ProductCard: React.FC<ProductCardProps> = ({
//   product,
//   quantity,
//   showAdminControls = false,
//   onIncrement,
//   onDecrement,
//   onAddToCart,
//   onViewProduct,
//   onEdit,
//   onDelete,
// }) => {
//   const navigate = useNavigate();
//   const { isDarkMode } = useTheme();
//   const { isAdmin } = useAuth();
//   const [modalOpen, setModalOpen] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [deleteModal, setDeleteModal] = useState(false);
//   const [isDeleting, setIsDeleting] = useState(false);

//   const handleAddToCart = () => {
//     if (!product.inStock) {
//       toast.error("Product is out of stock");
//       return;
//     }

//     if (onAddToCart) {
//       onAddToCart();
//     } else {
//       console.warn("onAddToCart callback is not provided");
//     }
//   };

//   const handleUpdate = () => {
//     setModalOpen(true);
//     console.log("info", "Product update feature coming soon");
//   };

//   const handleDelete = () => {
//     setDeleteModal(true);
//     console.log("info", "Product delete feature coming soon");
//   };

//   const handleViewProduct = (productId: string) => {
//     navigate(`${ROUTES.PRODUCTS_LIST}/${productId}`);
//   };

//   const handleCloseModal = () => {
//     setModalOpen(false);
//     setIsSubmitting(false);
//   };

//   const handleCloseDeleteModal = () => {
//     setDeleteModal(false);
//     setIsDeleting(false);
//   };

//   const handleConfirmDelete = async () => {
//     setIsDeleting(true);

//     try {
//       // Call the onDelete function from state.

//       toast.success("Success!", {
//         description: "Product has been deleted successfully",
//       });

//       handleCloseDeleteModal();
//     } catch (error) {
//       toast.error("Error", {
//         description: "Failed to delete product. Please try again.",
//       });
//       setIsDeleting(false);
//     }
//   };

//   const handleSubmitProduct = async (data: NewProductFormData) => {
//     setIsSubmitting(true);

//     try {
//       // Simulate API call
//       await new Promise((resolve) => setTimeout(resolve, 2000));

//       // Here you would typically make an API call to save the product
//       console.log("Submitting product:", data);

//       // Show success message
//       toast.success("Success!", {
//         description: "Product has been added successfully",
//       });

//       // Close modal
//       handleCloseModal();

//       // Optionally refresh the product list or add to local state
//       // You might want to refetch products or update your state here
//     } catch (error) {
//       toast.error("Error", {
//         description: "Failed to add product. Please try again.",
//       });
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div
//       className={`${
//         isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
//       } border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105`}
//     >
//       <div className="relative">
//         <img
//           src={product.name}
//           alt={product.name}
//           className="w-full h-48 object-cover"
//         />
//         <div className="absolute top-2 right-2">
//           {product.inStock ? (
//             <span className="bg-green-500 text-white px-2 py-1 rounded-md text-sm font-medium">
//               In Stock
//             </span>
//           ) : (
//             <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm font-medium">
//               Out of Stock
//             </span>
//           )}
//         </div>
//       </div>

//       <div className="p-4">
//         <div className="flex items-start justify-between mb-2">
//           <h3
//             className={`text-lg leading-tightest font-semibold ${
//               isDarkMode ? "text-white" : "text-gray-900"
//             } line-clamp-2`}
//           >
//             {product.name}
//           </h3>
//         </div>
//         <p
//           className={`text-md leading-comfy ${
//             isDarkMode ? "text-gray-400" : "text-gray-600"
//           } mb-2`}
//         >
//           {product.category}
//         </p>

//         <p
//           className={`text-md leading-comfy ${
//             isDarkMode ? "text-gray-300" : "text-gray-700"
//           } mb-3 line-clamp-2`}
//         >
//           {/*  since description is long, once connected with AP, we will make this part subject */}
//           {product.description}
//         </p>

//         <div className="flex items-center mb-2">
//           <div className="flex items-center">
//             {[...Array(5)].map((_, i) => (
//               <Star
//                 key={i}
//                 size={16}
//                 className={`${
//                   i < Math.floor(product.rating)
//                     ? "text-yellow-400 fill-current"
//                     : "text-gray-300"
//                 }`}
//               />
//             ))}
//           </div>
//           <span
//             className={`ml-2 text-sm ${
//               isDarkMode ? "text-gray-400" : "text-gray-600"
//             }`}
//           >
//             {product.rating}
//           </span>
//         </div>

//         <div className="flex items-center justify-between mb-4">
//           <span className="text-2xl font-bold text-blue-600">
//             KSh {product.price.toLocaleString()}
//           </span>
//         </div>

//         <div className="flex space-x-2">
//           <Button
//             onClick={() => handleAddToCart()}
//             disabled={!product.inStock}
//             className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors ${
//               product.inStock
//                 ? "bg-blue-600 hover:bg-blue-700 text-white"
//                 : "bg-gray-300 text-gray-500 cursor-not-allowed"
//             }`}
//           >
//             <ShoppingCart className="h-4 w-4" />
//             Add to Cart
//           </Button>

//           <Button
//             onClick={() => handleViewProduct(product.id)}
//             variant="ghost"
//             className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors ${
//               isDarkMode
//                 ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
//                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//             }`}
//           >
//             <Eye className="h-4 w-4" />
//             View
//           </Button>
//         </div>

//         <div className="flex space-x-2 mt-3">
//           {showAdminControls && isAdmin && (
//             <>
//               <Button
//                 onClick={handleUpdate}
//                 className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors ${
//                   isDarkMode
//                     ? "bg-yellow-600 text-white text-md hover:bg-yellow-700"
//                     : "bg-yellow-600 text-white text-md hover:bg-yellow-700"
//                 }`}
//               >
//                 <Edit className="h-4 w-4" />
//                 Edit
//               </Button>
//               <Button
//                 onClick={handleDelete}
//                 className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors ${
//                   isDarkMode
//                     ? "bg-red-600 text-white text-md hover:bg-red-700"
//                     : "bg-red-600 text-white text-md hover:bg-red-700"
//                 }`}
//               >
//                 <Trash2 className="h-4 w-4" />
//                 Delete
//               </Button>
//             </>
//           )}
//         </div>
//       </div>
//       <FormModal
//         isOpen={modalOpen}
//         onClose={handleCloseModal}
//         title="Edit Product"
//         onSubmit={() => handleSubmitProduct}
//         isLoading={isSubmitting}
//       >
//         <NewProductForm
//           onSubmit={handleSubmitProduct}
//           isLoading={isSubmitting}
//           title=""
//         />
//       </FormModal>
//       <DeleteModal
//         isOpen={deleteModal}
//         onClose={handleCloseDeleteModal}
//         onConfirm={handleConfirmDelete}
//         title="Delete Product"
//         itemName={product.name}
//         isLoading={isDeleting}
//       />
//     </div>
//   );
// };

// export default ProductCard;

import React, { useState } from "react";
import { Star, ShoppingCart, Eye, Edit, Trash2 } from "lucide-react";
import type { NewProductFormData, Product } from "../types";
import { useTheme } from "@/components/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/components/hooks/useAuth";
import { toast } from "sonner";
import FormModal from "@/components/Reusable/FormModal";
import NewProductForm from "../forms/NewProductForm";
import DeleteModal from "@/components/Reusable/DeleteModal";
import { useAppDispatch } from "@/components/store/hooks";
import { addToCart } from "@/components/store/slices/cartSlice";

interface ProductCardProps {
  product: Product;
  showAdminControls?: boolean;
  quantity: number;
  isInCart?: boolean;
  onIncrement?: () => void;
  onDecrement?: () => void;
  onAddToCart?: () => void;
  onViewProduct?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantity,
  isInCart = false,
  showAdminControls = false,
  onIncrement,
  onDecrement,
  onAddToCart,
  onViewProduct,
  onEdit,
  onDelete,
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isDarkMode } = useTheme();
  const { isAdmin } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleAddToCart = () => {
    if (!product.inStock) {
      toast.error("Product is out of stock");
      console.log("Add to cart blocked: out of stock", product.id);
      return;
    }

    console.log("Adding product to cart:", product.id, "Quantity:", quantity);
    dispatch(addToCart({ productId: product.id, quantity }));
  };

  const handleUpdate = () => {
    setModalOpen(true);
    console.log("Update modal opened for product:", product.id);
  };

  const handleDelete = () => {
    setDeleteModal(true);
    console.log("Delete modal opened for product:", product.id);
  };

  const handleViewProduct = () => {
    if (onViewProduct) {
      console.log("Viewing product:", product.id);
      onViewProduct();
    } else {
      console.warn("onViewProduct callback is not provided");
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setIsSubmitting(false);
  };

  const handleCloseDeleteModal = () => {
    setDeleteModal(false);
    setIsDeleting(false);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      console.log("Confirmed delete for product:", product.id);
      if (onDelete) onDelete();
      toast.success("Product deleted successfully");
      handleCloseDeleteModal();
    } catch (error) {
      toast.error("Failed to delete product");
      setIsDeleting(false);
    }
  };

  const handleSubmitProduct = async (data: NewProductFormData) => {
    setIsSubmitting(true);
    try {
      console.log("Submitting product data:", data);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Product submitted successfully");
      handleCloseModal();
    } catch (error) {
      toast.error("Failed to submit product");
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105`}
    >
      <div className="relative">
        <img
          src={product.name}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2">
          {product.inStock ? (
            <span className="bg-green-500 text-white px-2 py-1 rounded-md text-sm font-medium">
              In Stock
            </span>
          ) : (
            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm font-medium">
              Out of Stock
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <h3
          className={`text-lg leading-tightest font-semibold ${
            isDarkMode ? "text-white" : "text-gray-900"
          } line-clamp-2 mb-2`}
        >
          {product.name}
        </h3>
        <p
          className={`text-md leading-comfy ${
            isDarkMode ? "text-gray-400" : "text-gray-600"
          } mb-2`}
        >
          {product.category}
        </p>
        <p
          className={`text-md leading-comfy ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          } mb-3 line-clamp-2`}
        >
          {product.description}
        </p>

        <div className="flex items-center mb-2">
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
          <span
            className={`ml-2 text-sm ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {product.rating}
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-blue-600">
            KSh {product.price.toLocaleString()}
          </span>
        </div>

        <div className="flex space-x-2">
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors ${
              product.inStock
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>

          <Button
            onClick={handleViewProduct}
            variant="ghost"
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors ${
              isDarkMode
                ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Eye className="h-4 w-4" />
            View
          </Button>
        </div>

        <div className="flex space-x-2 mt-3">
          {showAdminControls && isAdmin && (
            <>
              <Button
                onClick={handleUpdate}
                className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors bg-yellow-600 text-white hover:bg-yellow-700"
              >
                <Edit className="h-4 w-4" />
                Edit
              </Button>
              <Button
                onClick={handleDelete}
                className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-md leading-comfy transition-colors bg-red-600 text-white hover:bg-red-700"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      <FormModal
        isOpen={modalOpen}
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

export default ProductCard;
