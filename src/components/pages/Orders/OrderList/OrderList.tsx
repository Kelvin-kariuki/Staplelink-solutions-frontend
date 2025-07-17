import React from "react";
import {
  Package,
  Calendar,
  MapPin,
  Smartphone,
  CheckCircle,
  Clock,
  Truck,
} from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
// import { useAuth } from "@/components/contexts/AuthContext";
import { ROUTES } from "@/components/routes/routeConstants";
import { useNavigate } from "react-router-dom";

const OrderList: React.FC = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  // const { user } = useAuth();

  // Mock orders data
  const orders = [
    {
      id: "ORD-2024-001",
      date: "2024-01-15",
      status: "Delivered",
      total: 25000,
      items: [
        { name: "Epson EcoTank L3250 Printer", quantity: 1, price: 25000 },
      ],
      paymentMethod: "M-Pesa",
      deliveryAddress: "Nairobi CBD, Kenya",
    },
    {
      id: "ORD-2024-002",
      date: "2024-01-20",
      status: "Processing",
      total: 63000,
      items: [
        { name: "TouchScreen POS Terminal", quantity: 1, price: 45000 },
        { name: "HD Security Camera System", quantity: 1, price: 18000 },
      ],
      paymentMethod: "Paybill",
      deliveryAddress: "Westlands, Nairobi",
    },
    {
      id: "ORD-2024-003",
      date: "2024-01-22",
      status: "Shipped",
      total: 35000,
      items: [{ name: "ETR Machine KRA Compliant", quantity: 1, price: 35000 }],
      paymentMethod: "M-Pesa",
      deliveryAddress: "Mombasa, Kenya",
    },
  ];

  const handleViewOrder = (orderId: string) => {
    console.log(orderId, "Order-Id");
    navigate(`${ROUTES.ORDERS_LIST}/${orderId}`);
  };

  // if (!user) {
  //   return (
  //     <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} py-8`}>
  //       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
  //         <div className="text-center py-12">
  //           <Package className={`mx-auto h-16 w-16 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'} mb-4`} />
  //           <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
  //             Please sign in to view your orders
  //           </p>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle className="text-green-500" size={20} />;
      case "Shipped":
        return <Truck className="text-blue-500" size={20} />;
      case "Processing":
        return <Clock className="text-yellow-500" size={20} />;
      default:
        return <Package className="text-gray-500" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "Shipped":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Processing":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-8`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          className={`text-3xl leading-tightest font-bold ${
            isDarkMode ? "text-white" : "text-gray-900"
          } mb-8`}
        >
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Package
              className={`mx-auto h-16 w-16 ${
                isDarkMode ? "text-gray-400" : "text-gray-400"
              } mb-4`}
            />
            <p
              className={`text-lg leading-comfy ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              } mb-4`}
            >
              No orders found
            </p>
            <p
              className={`text-md leading-comfy ${
                isDarkMode ? "text-gray-500" : "text-gray-500"
              }`}
            >
              Start shopping to see your orders here!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className={`${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                } border rounded-lg shadow-sm overflow-hidden`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2
                        className={`text-xl font-bold ${
                          isDarkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        Order #{order.id}
                      </h2>
                      <div className="flex items-center mt-2 space-x-4">
                        <div className="flex items-center">
                          <Calendar
                            className={`text-md ${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            } mr-1`}
                            size={16}
                          />
                          <span
                            className={`text-md ${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            }`}
                          >
                            {new Date(order.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div
                          className={`flex items-center px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusIcon(order.status)}
                          <span className="ml-1 text-md leading-comfy">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold text-blue-600`}>
                        KSh {order.total.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h3
                      className={`text-xl leading-comfy font-semibold ${
                        isDarkMode ? "text-white" : "text-gray-900"
                      } mb-3`}
                    >
                      Items Ordered
                    </h3>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center"
                        >
                          <div>
                            <p
                              className={`text-lg leading-comfy ${
                                isDarkMode ? "text-gray-300" : "text-gray-700"
                              }`}
                            >
                              {item.name}
                            </p>
                            <p
                              className={`text-md leading-comfy ${
                                isDarkMode ? "text-gray-400" : "text-gray-500"
                              }`}
                            >
                              Quantity: {item.quantity}
                            </p>
                          </div>
                          <p
                            className={`text-md font-semibold ${
                              isDarkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            KSh {item.price.toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start space-x-3">
                        <MapPin
                          className={`${
                            isDarkMode ? "text-gray-400" : "text-gray-500"
                          } mt-1`}
                          size={16}
                        />
                        <div>
                          <h4
                            className={`text-md font-semibold ${
                              isDarkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            Delivery Address
                          </h4>
                          <p
                            className={`text-md ${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            }`}
                          >
                            {order.deliveryAddress}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Smartphone
                          className={`${
                            isDarkMode ? "text-gray-400" : "text-gray-500"
                          } mt-1`}
                          size={16}
                        />
                        <div>
                          <h4
                            className={`text-md font-semibold ${
                              isDarkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            Payment Method
                          </h4>
                          <p
                            className={`text-md ${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            }`}
                          >
                            {order.paymentMethod}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-6 pt-4 border-t">
                    <div className="flex space-x-2">
                      <button
                        className={`px-4 py-2 text-md rounded-md border transition-colors ${
                          isDarkMode
                            ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                            : "border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        Track Order
                      </button>
                      <button
                        className={`px-4 py-2 text-md rounded-md border transition-colors ${
                          isDarkMode
                            ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                            : "border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                        onClick={() => handleViewOrder(order.id)}
                      >
                        View Details
                      </button>
                    </div>

                    {order.status === "Delivered" && (
                      <button className="px-4 py-2 text-md font-semibold bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                        Reorder
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderList;
