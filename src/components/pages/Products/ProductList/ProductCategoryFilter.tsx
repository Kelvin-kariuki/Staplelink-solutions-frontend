import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const ProductCategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <>
      <Select value={selectedCategory} onValueChange={onCategoryChange}>
        <SelectTrigger className="flex-1 sm:w-[180px] border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <SelectValue placeholder="Select category" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem
              key={category}
              value={category}
              className="data-[state=checked]:text-blue-600 data-[state=checked]:bg-blue-50"
            >
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
};

export default ProductCategoryFilter;
