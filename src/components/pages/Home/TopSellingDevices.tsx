import React from "react";
import { mockProducts } from "../../data/mockProducts";
import ProductCard from "../Products/ProductList/ProductCard";
import { useTheme } from "@/components/contexts/ThemeContext";

const TopSellingDevices: React.FC = () => {
  const { isDarkMode } = useTheme();
  const topProducts = mockProducts.slice(0, 3);

  const handleEdit = (product: any) => {
    // Handle product edit
    console.log("Edit product:", product);
  };

  const handleDelete = (productId: string) => {
    // Handle product delete
    console.log("Delete product:", productId);
  };

  return (
    <section className={`py-16 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Top-Selling Devices
          </h2>
          <p className="text-xl leading-comfy text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            These are our most popular business automation solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopSellingDevices;
