import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
}

const ProductSearchFilter: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  placeholder = "Search products...",
}) => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="pl-10 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
      />
    </div>
  );
};

export default ProductSearchFilter;
