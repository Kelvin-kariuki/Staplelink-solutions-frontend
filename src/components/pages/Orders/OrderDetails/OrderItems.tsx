import { ROUTES } from "@/components/routes/routeConstants";
import { Package } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import type { OrderItem } from "../orders.types";

interface OrderItemsProps {
  items: OrderItem[];
  orderStatus: string;
  isDarkMode: boolean;
}

const OrderItems: React.FC<OrderItemsProps> = ({
  items,
  orderStatus,
  isDarkMode,
}) => {
  const navigate = useNavigate();
  console.log("items in here", items)

  const getImageUrl = (imageName: string) => {
    if (!imageName) return undefined;
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
    const baseUrl = API_URL.endsWith('/') ? API_URL.slice(0, -1) : API_URL;
    return `${baseUrl}/public/img/products/${imageName}`;
  };

  const handleViewProduct = (productId: string) => {
    navigate(`${ROUTES.PRODUCTS_LIST}/${productId}`);
  };

  const handleWriteReview = (productId: string) => {
    console.log("Write review for product:", productId);
  };

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-sm p-6 mb-8`}
    >
      <h2
        className={`text-xl font-semibold ${
          isDarkMode ? "text-white" : "text-gray-900"
        } mb-6`}
      >
        Order Items ({items.length})
      </h2>
      <div className="space-y-6">
        {items.map((item, index) => {
          // Get the correct product ID
          const productId = typeof item.product === 'string'
            ? item.product
            : (item.product as { _id?: string })?._id || '';

          // Get the image URL
          const imageUrl = item.productImage 
            ? (item.productImage.startsWith('http') 
                ? item.productImage 
                : getImageUrl(item.productImage))
            : undefined;

          return (
            <div key={item._id || index} className="flex items-center space-x-4">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={item.productName}
                  className="w-20 h-20 object-cover rounded-md"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
              ) : (
                <div className="w-20 h-20 bg-gray-200 rounded-md flex items-center justify-center">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
              )}
              <div className="flex-1">
                <h3
                  className={`text-lg font-semibold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {item?.productName}
                </h3>
                <p
                  className={`text-md leading-comfy ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Quantity: {item.quantity} × KSh {item.price.toLocaleString()}
                </p>
                <p
                  className={`text-lg font-medium ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Total: KSh {item.total.toLocaleString()}
                </p>
              </div>
              <div className="flex flex-col space-y-2">
                <button
                  onClick={() => handleViewProduct(productId)}
                  className={`px-3 py-1 text-md leading-comfy font-medium rounded-md border transition-colors ${
                    isDarkMode
                      ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  View Product
                </button>
                {orderStatus.toLowerCase() === "delivered" && (
                  <button
                    onClick={() => handleWriteReview(productId)}
                    className="px-3 py-1 text-md leading-comfy font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Write Review
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderItems;