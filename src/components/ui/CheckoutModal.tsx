import React, { useState, useEffect } from "react";
import {
  X,
  CreditCard,
  Smartphone,
  Loader2,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import type { CheckoutModalProps } from "../pages/Cart/cart.types";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  checkPaymentStatus,
  clearCurrentPayment,
  initiatePayment,
} from "../store/slices/paymentSlice";
import { clearCart } from "../store/slices/cartSlice";
import { createOrder } from "../store/slices/ordersSlice";

interface PaymentStep {
  step:
    | "form"
    | "creating-order"
    | "processing"
    | "waiting"
    | "success"
    | "failed";
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  total,
  onCheckoutComplete,
}) => {
  const dispatch = useAppDispatch();

  const {
    currentPayment,
    isLoading: paymentLoading,
    isStatusLoading,
    error: paymentError,
  } = useAppSelector((state) => state.payment);

  const {
    currentOrder,
    isLoading: orderLoading,
    error: orderError,
  } = useAppSelector((state) => state.orders);

  const [paymentMethod, setPaymentMethod] = useState<"paybill" | "mpesa">(
    "mpesa"
  );
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    account: "",
  });
  const [paymentStep, setPaymentStep] = useState<PaymentStep["step"]>("form");
  const [statusCheckInterval, setStatusCheckInterval] =
    useState<NodeJS.Timeout | null>(null);

  const isLoading = paymentLoading || orderLoading;
  const error = paymentError || orderError;

  // Clear state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      dispatch(clearCurrentPayment());
      setPaymentStep("form");
    } else {
      if (statusCheckInterval) {
        clearInterval(statusCheckInterval);
        setStatusCheckInterval(null);
      }
    }

    return () => {
      if (statusCheckInterval) {
        clearInterval(statusCheckInterval);
      }
    };
  }, [isOpen, dispatch]);

  // Handle payment status updates
  useEffect(() => {
    if (currentPayment) {
      switch (currentPayment.status) {
        case "processing":
          setPaymentStep("waiting");
          startStatusPolling();
          break;
        case "completed":
          setPaymentStep("success");
          stopStatusPolling();
          setTimeout(() => {
            dispatch(clearCart());
            onCheckoutComplete();
            onClose();
          }, 3000);
          break;
        case "failed":
        case "cancelled":
        case "timeout":
          setPaymentStep("failed");
          stopStatusPolling();
          break;
      }
    }
  }, [currentPayment?.status]);

  const startStatusPolling = () => {
    if (currentPayment && statusCheckInterval === null) {
      const interval = setInterval(() => {
        dispatch(checkPaymentStatus(currentPayment._id));
      }, 5000);

      setStatusCheckInterval(interval);

      setTimeout(() => {
        if (interval) {
          clearInterval(interval);
          setStatusCheckInterval(null);
          if (currentPayment.status === "processing") {
            setPaymentStep("failed");
          }
        }
      }, 300000);
    }
  };

  const stopStatusPolling = () => {
    if (statusCheckInterval) {
      clearInterval(statusCheckInterval);
      setStatusCheckInterval(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (paymentMethod === "mpesa") {
      try {
        setPaymentStep("creating-order");
        const order = await dispatch(createOrder()).unwrap();

        setPaymentStep("processing");
        await dispatch(
          initiatePayment({
            orderId: order._id,
            phoneNumber: formData.phone,
            amount: order.total,
            accountReference: order.orderNumber,
            transactionDesc: `Payment for order ${order.orderNumber}`,
          })
        ).unwrap();
      } catch (error) {
        console.error("Checkout process failed:", error);
        setPaymentStep("failed");
      }
    } else {
      try {
        setPaymentStep("creating-order");
        await dispatch(createOrder()).unwrap();

        setTimeout(() => {
          dispatch(clearCart());
          onCheckoutComplete();
          onClose();
        }, 2000);
      } catch (error) {
        console.error("Order creation failed:", error);
        setPaymentStep("failed");
      }
    }
  };

  const handleClose = () => {
    stopStatusPolling();
    dispatch(clearCurrentPayment());
    onClose();
  };

  const handleRetry = () => {
    setPaymentStep("form");
    dispatch(clearCurrentPayment());
  };

  const renderPaymentStep = () => {
    switch (paymentStep) {
      case "creating-order":
        return (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Creating Order...
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Please wait while we create your order
            </p>
          </div>
        );

      case "processing":
        return (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Initiating Payment...
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Please wait while we process your payment request
            </p>
            {currentOrder && (
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Order {currentOrder.orderNumber} created successfully
                </p>
              </div>
            )}
          </div>
        );

      case "waiting":
        return (
          <div className="text-center py-8">
            <div className="relative mb-4">
              <Smartphone className="w-12 h-12 text-green-600 mx-auto" />
              {isStatusLoading && (
                <Loader2 className="w-6 h-6 animate-spin text-blue-600 absolute -top-1 -right-1" />
              )}
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Check Your Phone
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              An M-Pesa payment request has been sent to{" "}
              <span className="font-medium">{formData.phone}</span>
            </p>
            {currentOrder && (
              <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-800 dark:text-green-200">
                  Order {currentOrder.orderNumber} | Amount: KSh{" "}
                  {currentOrder.total.toLocaleString()}
                </p>
              </div>
            )}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Enter your M-Pesa PIN on your phone to complete the payment.
                This request will expire in 5 minutes.
              </p>
            </div>
            <button
              onClick={handleRetry}
              className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Cancel and try again
            </button>
          </div>
        );

      case "success":
        return (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Payment Successful!
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Your payment has been processed successfully.
            </p>
            {currentOrder && (
              <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <p className="text-sm text-green-800 dark:text-green-200 mb-2">
                  <strong>Order Number:</strong> {currentOrder.orderNumber}
                </p>
                {currentPayment?.mpesaDetails.transactionId && (
                  <p className="text-sm text-green-800 dark:text-green-200">
                    <strong>Transaction ID:</strong>{" "}
                    {currentPayment.mpesaDetails.transactionId}
                  </p>
                )}
              </div>
            )}
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              This window will close automatically...
            </p>
          </div>
        );

      case "failed":
        return (
          <div className="text-center py-8">
            <XCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              {currentOrder ? "Payment Failed" : "Order Creation Failed"}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {error ||
                currentPayment?.mpesaDetails.resultDescription ||
                "Something went wrong. Please try again."}
            </p>
            {currentOrder && (
              <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  Order {currentOrder.orderNumber} was created but payment
                  failed. You can retry payment from your orders page.
                </p>
              </div>
            )}
            <div className="space-x-4">
              <button
                onClick={handleRetry}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={handleClose}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        );

      default:
        return (
          <>
            <div className="mb-6">
              <h3 className="text-lg leading-comfy font-medium text-gray-900 dark:text-white mb-4">
                Order Summary
              </h3>
              <div className="space-y-2">
                {cartItems.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span className="text-md leading-comfy font-medium text-gray-600 dark:text-gray-400">
                      {item.product.name} x {item.quantity}
                    </span>
                    <span className="text-md leading-comfy font-medium text-gray-900 dark:text-white">
                      KSh {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Subtotal:
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      KSh {total.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      Shipping:
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      KSh 200
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                    <span className="text-gray-900 dark:text-white">
                      Total:
                    </span>
                    <span className="text-blue-600 dark:text-blue-400">
                      KSh {(total + 200).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Payment Method
              </h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="mpesa"
                    checked={paymentMethod === "mpesa"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as "mpesa")
                    }
                    className="w-4 h-4 text-blue-600"
                  />
                  <Smartphone className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700 text-md leading-comfy dark:text-gray-300">
                    M-Pesa STK Push
                  </span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paybill"
                    checked={paymentMethod === "paybill"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as "paybill")
                    }
                    className="w-4 h-4 text-blue-600"
                  />
                  <CreditCard className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700 text-md leading-comfy dark:text-gray-300">
                    Paybill
                  </span>
                </label>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-md leading-comfy font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-md leading-comfy font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="07XXXXXXXX or +254XXXXXXX"
                />
              </div>

              {paymentMethod === "paybill" && (
                <div>
                  <label className="block text-md leading-comfy font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Account Number
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.account}
                    onChange={(e) =>
                      setFormData({ ...formData, account: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              )}

              {paymentMethod === "mpesa" && (
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                  <div className="flex items-start">
                    <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
                    <div className="text-sm text-amber-800 dark:text-amber-200">
                      <p className="font-medium mb-1">
                        M-Pesa Payment Process:
                      </p>
                      <ul className="space-y-1 text-xs">
                        <li>• An order will be created first</li>
                        <li>
                          • You'll receive an STK push notification on your
                          phone
                        </li>
                        <li>
                          • Enter your M-Pesa PIN to authorize the payment
                        </li>
                        <li>• Payment confirmation will be instant</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 px-4 py-2 text-md leading-comfy font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 text-md leading-comfy font-semibold bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {isLoading && (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  )}
                  {paymentMethod === "mpesa"
                    ? "Create Order & Pay"
                    : "Create Order"}
                </button>
              </div>
            </form>
          </>
        );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {paymentStep === "form"
              ? "Checkout"
              : paymentStep === "creating-order"
              ? "Creating Order"
              : paymentStep === "processing"
              ? "Processing Payment"
              : paymentStep === "waiting"
              ? "Complete Payment"
              : paymentStep === "success"
              ? "Payment Successful"
              : "Payment Failed"}
          </h2>
          {paymentStep === "form" && (
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              disabled={isLoading}
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        <div className="p-6">{renderPaymentStep()}</div>
      </div>
    </div>
  );
};

export default CheckoutModal;
