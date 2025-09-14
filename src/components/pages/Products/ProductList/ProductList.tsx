import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/components/contexts/ThemeContext";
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
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import { addToCart } from "@/components/store/slices/cartSlice";
import ProductDialog from "@/components/Reusable/ProductDialog";
import NewProductForm from "../forms/NewProductForm";
import {
  createProduct,
  fetchProducts,
} from "@/components/store/slices/productsSlice";

// Separate component to handle individual product with hooks
const ProductCardWithQuantity: React.FC<{
  product: any;
  isAdmin: boolean;
  onViewProduct: (id: string) => void;
  onEdit: (product: any) => void;
  onDelete: (id: string) => void;
}> = ({ product, isAdmin, onViewProduct, onEdit, onDelete }) => {
  const dispatch = useAppDispatch();
  const { quantity, increment, decrement } = useProductQuantity(product.id);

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
      onViewProduct={() => onViewProduct(product.id)}
      onEdit={() => onEdit(product)}
      onDelete={() => onDelete(product.id)}
    />
  );
};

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

  const { products, filters, pagination, isLoading, error } = useAppSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(
      fetchProducts({
        ...filters,
        page: pagination.page,
        limit: pagination.limit,
      })
    );
  }, [dispatch, filters, pagination.page, pagination.limit]);

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  const filteredProducts = products
    .filter((product) => {
      const name = product.name ?? "";
      const description = product.description ?? "";
      const matchesSearch =
        name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price;
        case "popularity":
          return (b.reviews ?? 0) - (a.reviews ?? 0);
        default:
          return (a.name ?? "").localeCompare(b.name ?? "");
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
      await dispatch(createProduct(data)).unwrap();

      dispatch(
        fetchProducts({
          ...filters,
          page: pagination.page,
          limit: pagination.limit,
        })
      );
      toast.success("Product has been added successfully");
      handleCloseDialog();
    } catch (err: any) {
      toast.error("Failed to add product", { description: err });
    } finally {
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
          {filteredProducts.map((product) => (
            <ProductCardWithQuantity
              key={product.id}
              product={product}
              isAdmin={isAdmin}
              onViewProduct={handleViewProduct}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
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
