import React from "react";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import { ROUTES } from "@/components/routes/routeConstants";
import { useNavigate, useParams } from "react-router-dom";
import OrderHeader from "./OrderHeader";
import OrderItems from "./OrderItems";
import OrderTracking from "./OrderTracking";
import DeliveryInformation from "./DeliveryInformation";
import PaymentInformation from "./PaymentInformation";
import OrderActions from "./OrderActions";
import OrderSummary from "./OrderSummary";

const OrderDetails: React.FC = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const { orderId } = useParams<{ orderId: string }>();
  console.log(orderId);

  // Mock order data - in real app, this would come from API
  const order = {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "Delivered",
    total: 88000,
    items: [
      {
        id: "1",
        name: "Epson EcoTank L3250 Printer",
        quantity: 1,
        price: 25000,
        image:
          "https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=300",
      },
      {
        id: "2",
        name: "TouchScreen POS Terminal",
        quantity: 1,
        price: 45000,
        image:
          "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=300",
      },
      {
        id: "3",
        name: "HD Security Camera System",
        quantity: 1,
        price: 18000,
        image:
          "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=300",
      },
    ],
    paymentMethod: "M-Pesa",
    deliveryAddress: {
      name: "John Kamau",
      phone: "+254 700 123 456",
      address: "Tom Mboya Street, Nairobi CBD",
      city: "Nairobi",
      postalCode: "00100",
    },
    tracking: {
      orderPlaced: { date: "2024-01-15", time: "10:30 AM", completed: true },
      processing: { date: "2024-01-15", time: "2:15 PM", completed: true },
      shipped: { date: "2024-01-16", time: "9:00 AM", completed: true },
      delivered: { date: "2024-01-17", time: "3:45 PM", completed: true },
    },
    invoice: "INV-2024-001.pdf",
    estimatedDelivery: "2024-01-17",
    actualDelivery: "2024-01-17",
  };

  const onGoBackToOrders = () => {
    navigate(ROUTES.ORDERS_LIST);
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-8`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onGoBackToOrders}
          className={`flex items-center space-x-2 mb-6 ${
            isDarkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-600 hover:text-gray-900"
          } transition-colors`}
        >
          <ArrowLeft size={20} />
          <span>Back to Orders</span>
        </button>

        {/* Order Header */}
        <OrderHeader order={order} isDarkMode={isDarkMode} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Order Items and Tracking */}
          <div className="lg:col-span-2">
            <OrderItems
              items={order.items}
              orderStatus={order.status}
              isDarkMode={isDarkMode}
            />
            <OrderTracking tracking={order.tracking} isDarkMode={isDarkMode} />
          </div>

          {/* Right Column - Order Summary and Details */}
          <div className="space-y-8">
            <OrderSummary
              items={order.items}
              total={order.total}
              isDarkMode={isDarkMode}
            />

            <DeliveryInformation
              deliveryAddress={order.deliveryAddress}
              status={order.status}
              estimatedDelivery={order.estimatedDelivery}
              actualDelivery={order.actualDelivery}
              isDarkMode={isDarkMode}
            />

            <PaymentInformation
              paymentMethod={order.paymentMethod}
              isDarkMode={isDarkMode}
            />

            <OrderActions orderStatus={order.status} isDarkMode={isDarkMode} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
