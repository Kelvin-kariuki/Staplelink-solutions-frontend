import React from "react";
import { Plus, Minus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  isDarkMode: boolean;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  isDarkMode,
}) => {
  return (
    <div className="flex items-center space-x-4 mb-4">
      <span
        className={`text-md leading-comfy ${
          isDarkMode ? "text-white" : "text-gray-900"
        } font-medium`}
      >
        Quantity:
      </span>
      <div className={`flex items-center border rounded-md text-md ${
        isDarkMode ? "border-gray-600" : "border-gray-300"
      }`}>
        <button
          onClick={onDecrement}
          className={`p-2 font-bold transition-colors ${
            isDarkMode 
              ? "text-white hover:bg-gray-700" 
              : "text-blue-600 hover:bg-blue-50"
          }`}
        >
          <Minus size={16} />
        </button>
        <span
          className={`px-4 py-2 font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}
        >
          {quantity}
        </span>
        <button
          onClick={onIncrement}
          className={`p-2 font-bold transition-colors ${
            isDarkMode 
              ? "text-white hover:bg-gray-700" 
              : "text-blue-600 hover:bg-blue-50"
          }`}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
};