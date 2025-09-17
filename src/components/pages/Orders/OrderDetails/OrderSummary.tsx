import React from "react";
import type { OrderItem } from "../orders.types";

interface OrderSummaryProps {
  items: OrderItem[];
  total: number;
  subtotal?: number;
  shipping?: number;
  isDarkMode: boolean;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  items,
  total,
  subtotal,
  shipping = 0,
  isDarkMode,
}) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const calculatedSubtotal =
    subtotal || items.reduce((sum, item) => sum + item.total, 0);

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-sm p-6`}
    >
      <h2
        className={`text-xl leading-tightest font-bold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-4`}
      >
        Order Summary
      </h2>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span
            className={`text-md ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Subtotal ({totalItems} items)
          </span>
          <span
            className={`text-md ${isDarkMode ? "text-white" : "text-gray-900"}`}
          >
            KSh {calculatedSubtotal.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between">
          <span
            className={`text-md leading-comfy ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Shipping
          </span>
          <span
            className={`text-md leading-comfy ${
              shipping > 0
                ? isDarkMode
                  ? "text-white"
                  : "text-gray-900"
                : "text-green-600"
            } font-medium`}
          >
            {/* {shipping > 0 ? `KSh ${shipping.toLocaleString()}` : "Free"} */}
            {"Free"}
          </span>
        </div>
        <div className="flex justify-between">
          <span
            className={`text-md leading-comfy ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Tax
          </span>
          <span
            className={`text-md leading-comfy ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Included
          </span>
        </div>
        <div className="border-t pt-3">
          <div className="flex justify-between items-center">
            <span
              className={`text-lg leading-tightest font-semibold ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Total
            </span>
            <span
              className={`text-2xl leading-tightest font-bold text-blue-600`}
            >
              KSh {total.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
