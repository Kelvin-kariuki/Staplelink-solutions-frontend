import React from "react";
import {
  Calendar,
  Download,
  MessageCircle,
  CheckCircle,
  Clock,
  Truck,
  Package,
  AlertCircle,
} from "lucide-react";

interface OrderHeaderProps {
  order: {
    id: string;
    date: string;
    status: string;
    total: number;
  };
  isDarkMode: boolean;
}

const OrderHeader: React.FC<OrderHeaderProps> = ({ order, isDarkMode }) => {
  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return <CheckCircle className="text-green-500" size={20} />;
      case "shipped":
        return <Truck className="text-blue-500" size={20} />;
      case "processing":
      case "confirmed":
        return <Clock className="text-yellow-500" size={20} />;
      case "cancelled":
        return <AlertCircle className="text-red-500" size={20} />;
      default:
        return <Package className="text-gray-500" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "shipped":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "processing":
      case "confirmed":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  };

  return (
    <div
      className={`${
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border rounded-lg shadow-sm p-6 mb-8`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1
            className={`text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-900"
            } mb-2`}
          >
            Order #{order.id}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Calendar
                className={`text-md ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                } mr-2`}
                size={16}
              />
              <span
                className={`text-md ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Placed on {new Date(order.date).toLocaleDateString()}
              </span>
            </div>
            <div
              className={`flex items-center px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(
                order.status
              )}`}
            >
              {getStatusIcon(order.status)}
              <span className="ml-1">{formatStatus(order.status)}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 lg:mt-0 text-right">
          <p className={`text-3xl font-bold text-blue-600`}>
            KSh {order.total.toLocaleString()}
          </p>
          <div className="flex space-x-2 mt-2">
            <button
              className={`flex items-center space-x-1 px-4 py-2 text-md rounded-md border transition-colors ${
                isDarkMode
                  ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Download size={16} />
              <span>Download Invoice</span>
            </button>
            <button className="flex items-center space-x-1 px-4 py-2 text-md font-medium bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              <MessageCircle size={16} />
              <span>Contact Support</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderHeader;
