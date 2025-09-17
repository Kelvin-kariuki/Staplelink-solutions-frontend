import { useAppDispatch } from "@/components/store/hooks";
import { cancelOrder } from "@/components/store/slices/ordersSlice";
import { useState } from "react";
import { toast } from "sonner";
import type { OrderItem } from "../orders.types";
import CancelModal from "@/components/Reusable/CancelModal";

interface OrderActionsProps {
  orderStatus: string;
  orderId: string;
  orderNumber: string;
  orderItems: OrderItem[];
  isDarkMode: boolean;
}

const OrderActions: React.FC<OrderActionsProps> = ({
  orderStatus,
  orderId,
  orderNumber,
  orderItems,
  isDarkMode,
}) => {
  const dispatch = useAppDispatch();
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);

  const canCancelOrder = ["pending", "confirmed"].includes(
    orderStatus.toLowerCase()
  );
  const canReorder = orderStatus.toLowerCase() === "delivered";
  const canReturn = orderStatus.toLowerCase() === "delivered";

  const handleCloseCancelModal = () => {
    setCancelModal(false);
    setIsCancelling(false);
  };

  const handleCancelOrder = () => {
    if (!canCancelOrder) return;
    setCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    setIsCancelling(true);
    try {
      await dispatch(cancelOrder(orderId)).unwrap();
      toast.success("Order cancelled successfully");
      handleCloseCancelModal();
    } catch (error) {
      console.error("Failed to cancel order:", error);
      toast.error("Failed to cancel order");
      setIsCancelling(false);
    }
  };

  const handleReorder = () => {
    // Add items to cart and redirect to cart
    console.log("Reorder items:", orderItems);
    toast.info("Reorder functionality coming soon!");
  };

  const handleReturnItems = () => {
    // Handle return process
    console.log("Return items:", orderItems);
    toast.info("Return functionality coming soon!");
  };

  return (
    <>
      <div className="space-y-3">
        {canReorder && (
          <button
            onClick={handleReorder}
            className="w-full bg-blue-600 text-white text-md leading-comfy font-medium py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Reorder Items
          </button>
        )}

        {canReturn && (
          <button
            onClick={handleReturnItems}
            className={`w-full py-3 px-4 rounded-lg text-md leading-comfy font-medium transition-colors ${
              isDarkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Return Items
          </button>
        )}

        {canCancelOrder && (
          <button
            onClick={handleCancelOrder}
            disabled={isCancelling}
            className={`w-full py-3 px-4 rounded-lg text-md leading-comfy font-medium transition-colors ${
              isCancelling
                ? "opacity-50 cursor-not-allowed"
                : "bg-red-600 text-white hover:bg-red-700"
            }`}
          >
            {isCancelling ? "Cancelling..." : "Cancel Order"}
          </button>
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
            <strong>#{orderNumber}</strong>? This action cannot be undone and
            any payments will be processed for refund.
          </>
        }
        itemName={orderNumber}
        isLoading={isCancelling}
      />
    </>
  );
};

export default OrderActions;
