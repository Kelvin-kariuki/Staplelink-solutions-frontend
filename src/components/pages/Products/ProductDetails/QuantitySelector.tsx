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
      <div className="flex items-center border rounded-md text-md">
        <button
          onClick={onDecrement}
          className={`p-2 text-white ${
            isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
          } transition-colors`}
        >
          <Minus size={16} />
        </button>
        <span
          className={`px-4 py-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}
        >
          {quantity}
        </span>
        <button
          onClick={onIncrement}
          className={`p-2 text-white ${
            isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
          } transition-colors`}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
};
