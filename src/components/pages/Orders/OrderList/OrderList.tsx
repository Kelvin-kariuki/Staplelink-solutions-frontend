import React, { useEffect, useState } from "react";
import {
  Package,
  Calendar,
  MapPin,
  CheckCircle,
  Clock,
  Truck,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
} from "lucide-react";
import { useTheme } from "@/components/contexts/ThemeContext";
import { ROUTES } from "@/components/routes/routeConstants";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/components/hooks/useAuth";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import {
  cancelOrder,
  fetchMyOrders,
} from "@/components/store/slices/ordersSlice";
import CancelModal from "@/components/Reusable/CancelModal";
import { toast } from "sonner";
import { OrderLoading } from "./OrderLoading";
import { OrderError } from "./OrderError";
import OrderUtils from "../orderUtils";
import { EmptyOrders } from "./EmptyOrders";

const OrderList: React.FC = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  const { orders, pagination, isLoading, error } = useAppSelector(
    (state) => state.orders
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [cancelModal, setCancelModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedOrderNumber, setSelectedOrderNumber] = useState<string | null>(
    null
  );
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    if (user) {
      dispatch(
        fetchMyOrders({
          page: currentPage,
          limit: 10,
          ...(statusFilter && { status: statusFilter }),
        })
      );
    }
  }, [dispatch, user, currentPage, statusFilter]);

  const getImageUrl = (imageName: string) => {
    if (!imageName) return undefined;
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
    return `${API_URL}/public/img/products/${imageName}`;
  };

  const getOrderItemImageUrl = (item: any) => {
    if (item.productImage) {
      if (item.productImage.startsWith("http")) {
        return item.productImage;
      }
      return getImageUrl(item.productImage);
    }

    if (item.images && item.images.length > 0) {
      return getImageUrl(item.images[0]);
    }

    return undefined;
  };

  const handleViewOrder = (orderId: string) => {
    navigate(`${ROUTES.ORDERS_LIST}/${orderId}`);
  };

  const handleCancelOrder = (orderId: string, orderNumber: string) => {
    setSelectedOrderId(orderId);
    setSelectedOrderNumber(orderNumber);
    setCancelModal(true);
  };

  const handleCloseCancelModal = () => {
    setCancelModal(false);
    setSelectedOrderId(null);
    setSelectedOrderNumber(null);
    setIsCancelling(false);
  };

  const handleConfirmCancel = async () => {
    if (!selectedOrderId) return;

    setIsCancelling(true);
    try {
      await dispatch(cancelOrder(selectedOrderId)).unwrap();
      toast.success("Order cancelled successfully");
      handleCloseCancelModal();
    } catch (error) {
      console.error("Failed to cancel order:", error);
      toast.error("Failed to cancel order");
      setIsCancelling(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status === statusFilter ? "" : status);
    setCurrentPage(1);
  };

  const handleShopNow = () => {
    navigate(ROUTES.PRODUCTS_LIST);
  };

  const handleRetry = () => {
    dispatch(fetchMyOrders({ page: currentPage, limit: 10 }));
  };

  if (!user) {
    return (
      <div
        className={`min-h-screen ${
          isDarkMode ? "bg-gray-900" : "bg-gray-50"
        } py-4 sm:py-8`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <Package
              className={`mx-auto h-12 w-12 sm:h-16 sm:w-16 ${
                isDarkMode ? "text-gray-400" : "text-gray-400"
              } mb-4`}
            />
            <p
              className={`text-base sm:text-lg ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              } mb-4`}
            >
              Please sign in to view your orders
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading && orders.length === 0) {
    return <OrderLoading message="Loading your orders..." />;
  }

  if (error) {
    return <OrderError error={error} onRetry={handleRetry} />;
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="text-green-500" size={16} />;
      case "shipped":
        return <Truck className="text-blue-500" size={16} />;
      case "processing":
      case "confirmed":
        return <Clock className="text-yellow-500" size={16} />;
      case "cancelled":
        return <AlertCircle className="text-red-500" size={16} />;
      default:
        return <Package className="text-gray-500" size={16} />;
    }
  };

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-4 sm:py-8`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          className={`text-2xl sm:text-3xl leading-tightest font-bold ${
            isDarkMode ? "text-white" : "text-gray-900"
          } mb-6 sm:mb-8`}
        >
          My Orders
        </h1>

        {/* Status Filters - Mobile Scrollable */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {[
              "pending",
              "confirmed",
              "processing",
              "shipped",
              "delivered",
              "cancelled",
            ].map((status) => (
              <button
                key={status}
                onClick={() => handleStatusFilter(status)}
                className={`px-3 sm:px-4 py-2 text-sm rounded-md border transition-colors whitespace-nowrap flex-shrink-0 ${
                  statusFilter === status
                    ? "bg-blue-600 text-white border-blue-600"
                    : isDarkMode
                    ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {OrderUtils.formatStatus(status)}
              </button>
            ))}
          </div>
        </div>

        {orders.length === 0 ? (
          <EmptyOrders
            title={
              statusFilter
                ? `No ${OrderUtils.formatStatus(
                    statusFilter
                  ).toLowerCase()} orders found`
                : "No orders found"
            }
            message={
              statusFilter
                ? `You don't have any ${OrderUtils.formatStatus(
                    statusFilter
                  ).toLowerCase()} orders yet.`
                : "Start shopping to see your orders here!"
            }
            onShopNow={handleShopNow}
          />
        ) : (
          <>
            <div className="space-y-4 sm:space-y-6">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className={`${
                    isDarkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  } border rounded-lg shadow-sm overflow-hidden`}
                >
                  <div className="p-4 sm:p-6">
                    {/* Mobile Header - Stacked Layout */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-2 sm:space-y-0">
                      <div className="flex-1">
                        <h2
                          className={`text-lg sm:text-xl font-bold ${
                            isDarkMode ? "text-white" : "text-gray-900"
                          } mb-2`}
                        >
                          Order #{order.orderNumber}
                        </h2>
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                          <div className="flex items-center">
                            <Calendar
                              className={`text-md ${
                                isDarkMode ? "text-gray-400" : "text-gray-500"
                              } mr-1`}
                              size={14}
                            />
                            <span
                              className={`text-sm ${
                                isDarkMode ? "text-gray-400" : "text-gray-500"
                              }`}
                            >
                              {OrderUtils.formatDate(order.createdAt)}
                            </span>
                          </div>
                          <div
                            className={`inline-flex items-center px-2 sm:px-3 py-1 text-xs font-medium rounded-full border ${OrderUtils.getStatusColorClass(
                              order.status
                            )} w-fit`}
                          >
                            {getStatusIcon(order.status)}
                            <span className="ml-1 text-xs sm:text-sm">
                              {OrderUtils.formatStatus(order.status)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p
                          className={`text-xl sm:text-2xl font-bold text-blue-600`}
                        >
                          {OrderUtils.formatCurrency(order.total)}
                        </p>
                        <p
                          className={`text-xs sm:text-sm ${
                            isDarkMode ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          {OrderUtils.getOrderSummary(order)}
                        </p>
                      </div>
                    </div>

                    {/* Items Section - Simplified for Mobile */}
                    <div className="border-t pt-4">
                      <h3
                        className={`text-base sm:text-xl font-semibold ${
                          isDarkMode ? "text-white" : "text-gray-900"
                        } mb-3`}
                      >
                        Items Ordered
                      </h3>
                      <div className="space-y-3">
                        {order.items.map((item, index) => {
                          const imageUrl = getOrderItemImageUrl(item);

                          return (
                            <div
                              key={index}
                              className="flex items-start space-x-3"
                            >
                              {imageUrl ? (
                                <img
                                  src={imageUrl}
                                  alt={item.productName}
                                  className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-md flex-shrink-0"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    // Try fallback image first.
                                    if (
                                      !target.src.includes("placeholder.jpg")
                                    ) {
                                      target.style.display = "none";
                                    }
                                  }}
                                />
                              ) : (
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-md flex-shrink-0 flex items-center justify-center">
                                  <Package className="w-6 h-6 text-gray-400" />
                                </div>
                              )}

                              <div className="flex-1 min-w-0">
                                <p
                                  className={`text-sm sm:text-base font-medium ${
                                    isDarkMode
                                      ? "text-gray-300"
                                      : "text-gray-700"
                                  } truncate`}
                                >
                                  {item.productName}
                                </p>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-1">
                                  <p
                                    className={`text-xs sm:text-sm ${
                                      isDarkMode
                                        ? "text-gray-400"
                                        : "text-gray-500"
                                    }`}
                                  >
                                    Qty: {item.quantity} ×{" "}
                                    {OrderUtils.formatCurrency(item.price)}
                                  </p>
                                  <p
                                    className={`text-sm sm:text-base font-semibold ${
                                      isDarkMode
                                        ? "text-white"
                                        : "text-gray-900"
                                    } mt-1 sm:mt-0`}
                                  >
                                    {OrderUtils.formatCurrency(item.total)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Shipping Address - Collapsible on Mobile */}
                    {order.shippingAddress && (
                      <div className="border-t pt-4 mt-4">
                        <div className="flex items-start space-x-3">
                          <MapPin
                            className={`${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            } mt-1 flex-shrink-0`}
                            size={14}
                          />
                          <div className="flex-1 min-w-0">
                            <h4
                              className={`text-sm sm:text-base font-semibold ${
                                isDarkMode ? "text-white" : "text-gray-900"
                              } mb-1`}
                            >
                              Delivery Address
                            </h4>
                            <div
                              className={`text-xs sm:text-sm ${
                                isDarkMode ? "text-gray-400" : "text-gray-500"
                              } space-y-1`}
                            >
                              <p>
                                {order.shippingAddress.firstName}{" "}
                                {order.shippingAddress.lastName}
                              </p>
                              <p>{order.shippingAddress.street}</p>
                              <p>
                                {order.shippingAddress.city},{" "}
                                {order.shippingAddress.county}{" "}
                                {order.shippingAddress.postalCode}
                              </p>
                              {order.shippingAddress.phone && (
                                <p>Tel: {order.shippingAddress.phone}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Order Progress - Mobile */}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 space-y-1 sm:space-y-0">
                        <h4
                          className={`text-sm sm:text-base font-semibold ${
                            isDarkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          Order Progress
                        </h4>
                        {OrderUtils.getEstimatedDelivery(order) && (
                          <span
                            className={`text-xs sm:text-sm ${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            }`}
                          >
                            Est. delivery:{" "}
                            {OrderUtils.getEstimatedDelivery(order)}
                          </span>
                        )}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${OrderUtils.getStatusProgress(
                              order.status
                            )}%`,
                          }}
                        ></div>
                      </div>
                      {order.status === "delivered" &&
                        OrderUtils.getProcessingTime(order) && (
                          <p
                            className={`text-xs sm:text-sm ${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            }`}
                          >
                            Delivered in {OrderUtils.getProcessingTime(order)}
                          </p>
                        )}
                    </div>

                    {/* Actions - Mobile */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-6 pt-4 border-t space-y-3 sm:space-y-0">
                      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                        <button
                          className={`w-full sm:w-auto px-4 py-2 text-sm rounded-md border transition-colors ${
                            isDarkMode
                              ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                              : "border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                          onClick={() => handleViewOrder(order._id)}
                        >
                          <Eye className="h-4 w-4 inline mr-2" />
                          View Details
                        </button>

                        {OrderUtils.canCancelOrder(order) && (
                          <button
                            onClick={() =>
                              handleCancelOrder(order._id, order.orderNumber)
                            }
                            disabled={
                              isCancelling && selectedOrderId === order._id
                            }
                            className={`w-full sm:w-auto px-4 py-2 text-sm rounded-md border transition-colors ${
                              isCancelling && selectedOrderId === order._id
                                ? "opacity-50 cursor-not-allowed"
                                : "border-red-300 text-red-700 hover:bg-red-50"
                            }`}
                          >
                            <X className="h-4 w-4 inline mr-2" />
                            {isCancelling && selectedOrderId === order._id
                              ? "Cancelling..."
                              : "Cancel Order"}
                          </button>
                        )}
                      </div>

                      {OrderUtils.canReorder(order) && (
                        <button className="w-full sm:w-auto px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors mt-2 sm:mt-0">
                          Reorder
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile-Friendly Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-8 space-y-4 sm:space-y-0">
                <div
                  className={`text-xs sm:text-sm text-center sm:text-left ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Showing {orders.length} of {pagination.totalOrders} orders
                </div>

                {/* Mobile Pagination - Simplified */}
                <div className="flex items-center justify-center space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={!pagination.hasPrevPage}
                    className={`p-2 rounded-md border transition-colors ${
                      !pagination.hasPrevPage
                        ? "opacity-50 cursor-not-allowed"
                        : isDarkMode
                        ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {/* Show fewer page numbers on mobile */}
                  <div className="hidden sm:flex items-center space-x-1">
                    {Array.from(
                      { length: Math.min(5, pagination.totalPages) },
                      (_, i) => {
                        const page = i + 1;
                        const isActive = page === pagination.currentPage;
                        return (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-3 py-1 text-sm rounded-md transition-colors ${
                              isActive
                                ? "bg-blue-600 text-white"
                                : isDarkMode
                                ? "text-gray-300 hover:bg-gray-700"
                                : "text-gray-700 hover:bg-gray-50"
                            }`}
                          >
                            {page}
                          </button>
                        );
                      }
                    )}
                    {pagination.totalPages > 5 && (
                      <span
                        className={`px-2 text-sm ${
                          isDarkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        of {pagination.totalPages}
                      </span>
                    )}
                  </div>

                  {/* Mobile page indicator */}
                  <div className="sm:hidden">
                    <span
                      className={`text-sm ${
                        isDarkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {pagination.currentPage} / {pagination.totalPages}
                    </span>
                  </div>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={!pagination.hasNextPage}
                    className={`p-2 rounded-md border transition-colors ${
                      !pagination.hasNextPage
                        ? "opacity-50 cursor-not-allowed"
                        : isDarkMode
                        ? "border-gray-600 text-gray-300 hover:bg-gray-700"
                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Cancel Order Modal */}
      <CancelModal
        isOpen={cancelModal}
        onClose={handleCloseCancelModal}
        onConfirm={handleConfirmCancel}
        title="Cancel Order"
        description={
          <>
            Are you sure you want to cancel order{" "}
            <strong>#{selectedOrderNumber}</strong>? This action cannot be
            undone and any payments will be processed for refund.
          </>
        }
        itemName={selectedOrderNumber || ""}
        isLoading={isCancelling}
      />
    </div>
  );
};

export default OrderList;
