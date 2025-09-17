import type { Order } from "./orders.types";

export const OrderUtils = {
  /**
   * Format order status for display.
   */
  formatStatus: (status: string): string => {
    const statusMap: { [key: string]: string } = {
      pending: "Pending",
      confirmed: "Confirmed",
      processing: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
    };
    return statusMap[status] || status;
  },
  

  /**
   * Get status color classes for Tailwind.
   */
  getStatusColorClass: (status: string): string => {
    switch (status) {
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
  },

  /**
   * Check if order can be cancelled.
   */
  canCancelOrder: (order: Order): boolean => {
    return ["pending", "confirmed"].includes(order.status);
  },

  /**
   * Check if order can be reordered
   */
  canReorder: (order: Order): boolean => {
    return order.status === "delivered";
  },

  /**
   * Format currency with KSh.
   */
  formatCurrency: (amount: number): string => {
    return `KSh ${amount.toLocaleString()}`;
  },

  /**
   * Format date for display.
   */
  formatDate: (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-KE", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  },

  /**
   * Format date with time.
   */
  formatDateTime: (dateString: string): string => {
    return new Date(dateString).toLocaleString("en-KE", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  },

  /**
   * Get order summary text.
   */
  getOrderSummary: (order: Order): string => {
    const itemCount = order.items.length;
    if (itemCount === 1) {
      return `1 item • ${OrderUtils.formatCurrency(order.total)}`;
    }
    return `${itemCount} items • ${OrderUtils.formatCurrency(order.total)}`;
  },

  /**
   * Get status progress percentage.
   */
  getStatusProgress: (status: string): number => {
    const progressMap: { [key: string]: number } = {
      pending: 20,
      confirmed: 40,
      processing: 60,
      shipped: 80,
      delivered: 100,
      cancelled: 0,
    };
    return progressMap[status] || 0;
  },

  /**
   * Get next possible statuses for admin.
   */
  getNextStatuses: (currentStatus: string): string[] => {
    const statusFlow: { [key: string]: string[] } = {
      pending: ["confirmed", "cancelled"],
      confirmed: ["processing", "cancelled"],
      processing: ["shipped", "cancelled"],
      shipped: ["delivered"],
      delivered: [],
      cancelled: [],
    };
    return statusFlow[currentStatus] || [];
  },

  /**
   * Calculate order processing time.
   */
  getProcessingTime: (order: Order): string | null => {
    if (!order.deliveredAt) return null;

    const created = new Date(order.createdAt);
    const delivered = new Date(order.deliveredAt);
    const diffTime = Math.abs(delivered.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "1 day";
    return `${diffDays} days`;
  },

  /**
   * Get estimated delivery date (for pending/processing orders).
   */
  getEstimatedDelivery: (order: Order): string | null => {
    if (["delivered", "cancelled"].includes(order.status)) return null;

    const created = new Date(order.createdAt);
    const estimated = new Date(created);
    estimated.setDate(created.getDate() + 5); // Assuming 5 days delivery time

    return OrderUtils.formatDate(estimated.toISOString());
  },

  /**
   * Validate order data.
   */
  validateOrder: (order: Partial<Order>): string[] => {
    const errors: string[] = [];

    if (!order.items || order.items.length === 0) {
      errors.push("Order must contain at least one item");
    }

    if (!order.total || order.total <= 0) {
      errors.push("Order total must be greater than 0");
    }

    if (order.items) {
      order.items.forEach((item, index) => {
        if (!item.productName) {
          errors.push(`Item ${index + 1} must have a product name`);
        }
        if (!item.quantity || item.quantity <= 0) {
          errors.push(`Item ${index + 1} must have a valid quantity`);
        }
        if (!item.price || item.price <= 0) {
          errors.push(`Item ${index + 1} must have a valid price`);
        }
      });
    }

    return errors;
  },

  /**
   * Group orders by status.
   */
  groupOrdersByStatus: (orders: Order[]): { [key: string]: Order[] } => {
    return orders.reduce((groups, order) => {
      const status = order.status;
      if (!groups[status]) {
        groups[status] = [];
      }
      groups[status].push(order);
      return groups;
    }, {} as { [key: string]: Order[] });
  },

  /**
   * Sort orders by date (newest first).
   */
  sortOrdersByDate: (orders: Order[], ascending = false): Order[] => {
    return [...orders].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return ascending ? dateA - dateB : dateB - dateA;
    });
  },

  /**
   * Filter orders by date range.
   */
  filterOrdersByDateRange: (
    orders: Order[],
    startDate: string,
    endDate: string
  ): Order[] => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    return orders.filter((order) => {
      const orderDate = new Date(order.createdAt);
      return orderDate >= start && orderDate <= end;
    });
  },

  /**
   * Calculate total revenue from orders.
   */
  calculateTotalRevenue: (orders: Order[]): number => {
    return orders
      .filter((order) => order.status !== "cancelled")
      .reduce((total, order) => total + order.total, 0);
  },

  /**
   * Get payment method display name.
   */
  getPaymentMethodDisplay: (method: string): string => {
    const methodMap: { [key: string]: string } = {
      mpesa: "M-Pesa",
      card: "Credit/Debit Card",
      bank: "Bank Transfer",
      cash: "Cash on Delivery",
      paybill: "Paybill",
    };
    return methodMap[method.toLowerCase()] || method;
  },
};

export default OrderUtils;
