import React from "react";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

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
        {items.map((item) => (
          <div key={item.id} className="flex items-center space-x-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div className="flex-1">
              <h3
                className={`text-lg font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {item.name}
              </h3>
              <p
                className={`text-md leading-comfy ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Quantity: {item.quantity}
              </p>
              <p
                className={`text-lg font-medium ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                KSh {item.price.toLocaleString()}
              </p>
            </div>
            <div className="flex flex-col space-y-2">
              <button
                className={`px-3 py-1 text-md leading-comfy font-medium rounded-md border transition-colors ${
                  isDarkMode
                    ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                View Product
              </button>
              {orderStatus === "Delivered" && (
                <button className="px-3 py-1 text-md leading-comfy font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Write Review
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderItems;
