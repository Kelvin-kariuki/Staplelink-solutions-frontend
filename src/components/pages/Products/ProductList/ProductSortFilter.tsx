import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SortOption {
  value: string;
  label: string;
}

interface SortFilterProps {
  sortBy: string;
  onSortChange: (sortBy: string) => void;
  options?: SortOption[];
}

const ProductSortFilter: React.FC<SortFilterProps> = ({
  sortBy,
  onSortChange,
  options = [
    { value: "name", label: "Sort by Name" },
    { value: "price", label: "Sort by Price" },
    { value: "popularity", label: "Sort by Popularity" },
  ],
}) => {
  return (
    <>
      <Select value={sortBy} onValueChange={onSortChange}>
        <SelectTrigger className="flex-1 sm:w-[180px] border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <SelectValue placeholder="Sort by..." />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="data-[state=checked]:text-blue-600 data-[state=checked]:bg-blue-50"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
};

export default ProductSortFilter;
