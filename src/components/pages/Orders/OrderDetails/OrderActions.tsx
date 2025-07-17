import React from "react";

interface OrderActionsProps {
  orderStatus: string;
  isDarkMode: boolean;
}

const OrderActions: React.FC<OrderActionsProps> = ({
  orderStatus,
  isDarkMode,
}) => {
  if (orderStatus !== "Delivered") {
    return null;
  }

  return (
    <div className="space-y-3">
      <button className="w-full bg-blue-600 text-white text-md leading-comfy font-medium py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
        Reorder Items
      </button>
      <button
        className={`w-full py-3 px-4 rounded-lg text-md leading-comfy font-medium transition-colors ${
          isDarkMode
            ? "bg-gray-700 text-white hover:bg-gray-600"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        Return Items
      </button>
    </div>
  );
};

export default OrderActions;
