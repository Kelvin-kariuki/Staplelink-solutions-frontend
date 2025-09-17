import React, { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import { ROUTES } from "@/components/routes/routeConstants";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import {
  fetchOrder,
  clearCurrentOrder,
} from "@/components/store/slices/ordersSlice";
import OrderHeader from "./OrderHeader";
import OrderItems from "./OrderItems";
import OrderTracking from "./OrderTracking";
import DeliveryInformation from "./DeliveryInformation";
import PaymentInformation from "./PaymentInformation";
import OrderActions from "./OrderActions";
import OrderSummary from "./OrderSummary";
import { OrderLoading } from "../OrderList/OrderLoading";
import { OrderError } from "../OrderList/OrderError";

const OrderDetails: React.FC = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const { orderId } = useParams<{ orderId: string }>();
  const dispatch = useAppDispatch();

  const { currentOrder, isLoading, error } = useAppSelector(
    (state) => state.orders
  );

  useEffect(() => {
    if (orderId) {
      dispatch(fetchOrder(orderId));
    }

    return () => {
      dispatch(clearCurrentOrder());
    };
  }, [dispatch, orderId]);

  const onGoBackToOrders = () => {
    navigate(ROUTES.ORDERS_LIST);
  };

  const handleRetry = () => {
    if (orderId) {
      dispatch(fetchOrder(orderId));
    }
  };

  if (isLoading) {
    return <OrderLoading message="Loading order details..." />;
  }

  if (error) {
    return <OrderError error={error} onRetry={handleRetry} />;
  }

  if (!currentOrder) {
    return (
      <div
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        } py-8`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h2
              className={`text-2xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-900"
              } mb-4`}
            >
              Order Not Found
            </h2>
            <p
              className={`text-lg ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              } mb-6`}
            >
              The order you're looking for doesn't exist or you don't have
              permission to view it.
            </p>
            <button
              onClick={onGoBackToOrders}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Generate tracking data based on order status and timestamps
  const tracking = {
    orderPlaced: {
      date: currentOrder.createdAt,
      time: new Date(currentOrder.createdAt).toLocaleTimeString(),
      completed: true,
    },
    processing: {
      date: currentOrder.confirmedAt || currentOrder.createdAt,
      time: currentOrder.confirmedAt
        ? new Date(currentOrder.confirmedAt).toLocaleTimeString()
        : new Date(currentOrder.createdAt).toLocaleTimeString(),
      completed: ["confirmed", "processing", "shipped", "delivered"].includes(
        currentOrder.status
      ),
    },
    shipped: {
      date: currentOrder.shippedAt || "",
      time: currentOrder.shippedAt
        ? new Date(currentOrder.shippedAt).toLocaleTimeString()
        : "",
      completed: ["shipped", "delivered"].includes(currentOrder.status),
    },
    delivered: {
      date: currentOrder.deliveredAt || "",
      time: currentOrder.deliveredAt
        ? new Date(currentOrder.deliveredAt).toLocaleTimeString()
        : "",
      completed: currentOrder.status === "delivered",
    },
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-8`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <OrderHeader
          order={{
            id: currentOrder.orderNumber,
            date: currentOrder.createdAt,
            status: currentOrder.status,
            total: currentOrder.total,
          }}
          isDarkMode={isDarkMode}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <OrderItems
              items={currentOrder.items}
              orderStatus={currentOrder.status}
              isDarkMode={isDarkMode}
            />
            <OrderTracking tracking={tracking} isDarkMode={isDarkMode} />
          </div>

          <div className="space-y-8">
            <OrderSummary
              items={currentOrder.items}
              total={currentOrder.total}
              subtotal={currentOrder.subtotal}
              shipping={currentOrder.shipping}
              isDarkMode={isDarkMode}
            />

            {currentOrder.shippingAddress && (
              <DeliveryInformation
                deliveryAddress={{
                  name: `${currentOrder.shippingAddress.firstName} ${currentOrder.shippingAddress.lastName}`,
                  phone: currentOrder.shippingAddress.phone || "",
                  address: currentOrder.shippingAddress.street,
                  city: `${currentOrder.shippingAddress.city}, ${currentOrder.shippingAddress.county}`,
                  postalCode: currentOrder.shippingAddress.postalCode,
                }}
                status={currentOrder.status}
                estimatedDelivery={currentOrder.deliveredAt || ""}
                actualDelivery={currentOrder.deliveredAt}
                isDarkMode={isDarkMode}
              />
            )}

            <PaymentInformation
              paymentMethod={currentOrder.payment?.method || "M-Pesa"}
              paymentStatus={currentOrder.paymentStatus}
              isDarkMode={isDarkMode}
            />

            <OrderActions
              orderStatus={currentOrder.status}
              orderNumber={currentOrder.orderNumber}
              orderId={currentOrder._id}
              orderItems={currentOrder.items}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
