import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/components/contexts/ThemeContext";
import { mockProducts } from "@/components/data/mockProducts";
import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import ProductSearchFilter from "./ProductSearchFilter";
import ProductCategoryFilter from "./ProductCategoryFilter";
import ProductSortFilter from "./ProductSortFilter";
import { ROUTES } from "@/components/routes/routeConstants";
import { useAuth } from "@/components/hooks/useAuth";
import type { NewProductFormData } from "../types";
import { toast } from "sonner";
import { useProductQuantity } from "@/components/hooks/useProductQuantity";
import { useAppDispatch } from "@/components/store/hooks";
import { addToCart } from "@/components/store/slices/cartSlice";
import ProductDialog from "@/components/Reusable/ProductDialog";
import NewProductForm from "../forms/NewProductForm";

const ProductList: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    "All",
    ...Array.from(new Set(mockProducts.map((p) => p.category))),
  ];

  const filteredProducts = mockProducts
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price;
        case "popularity":
          return b.reviews - a.reviews;
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleEdit = (product: any) => {
    // Handle product edit
    console.log("Edit product:", product);
  };

  const handleDelete = (productId: string) => {
    // Handle product delete
    console.log("Delete product:", productId);
  };

  const handleViewProduct = (productId: string) => {
    navigate(`${ROUTES.PRODUCTS_LIST}/${productId}`);
  };

  const handleOpenDialog = () => {
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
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
        description: "Product has been added successfully",
      });

      // Close dialog
      handleCloseDialog();

      // Optionally refresh the product list or add to local state
      // You might want to refetch products or update your state here
    } catch (error) {
      toast.error("Error", {
        description: "Failed to add product. Please try again.",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-8`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1
            className={`text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Products
          </h1>
          {isAdmin && (
            <Button
              onClick={handleOpenDialog}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Add New Product</span>
            </Button>
          )}
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
            <ProductSearchFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              placeholder="Search products..."
            />

            <div className="flex space-x-4">
              <ProductCategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              <ProductSortFilter sortBy={sortBy} onSortChange={setSortBy} />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const { quantity, increment, decrement } =
              useProductQuantity(product.id);

            return (
              <ProductCard
                key={product.id}
                product={product}
                quantity={quantity}
                onIncrement={increment}
                onDecrement={decrement}
                onAddToCart={() =>
                  dispatch(addToCart({ productId: product.id, quantity: 1 }))
                }
                showAdminControls={isAdmin}
                onViewProduct={() => handleViewProduct(product.id)}
                onEdit={() => handleEdit(product)}
                onDelete={() => handleDelete(product.id)}
              />
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p
              className={`text-lg ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              No products found matching your criteria.
            </p>
          </div>
        )}
      </div>

      {/* Add Product Dialog */}
      <ProductDialog
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        title="Add New Product"
        maxWidth="2xl"
      >
        <NewProductForm
          onSubmit={handleSubmitProduct}
          onCancel={handleCloseDialog}
          isLoading={isSubmitting}
        />
      </ProductDialog>
    </div>
  );
};

export default ProductList;
