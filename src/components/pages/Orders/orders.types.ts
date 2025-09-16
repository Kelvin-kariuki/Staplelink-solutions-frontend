export interface OrderItem {
  product: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  total: number;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  county: string;
  postalCode: string;
  phone: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress?: ShippingAddress;
  status:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  paymentStatus: "pending" | "paid" | "failed";
  createdAt: string;
  confirmedAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  payment?: any;
}

export interface OrderListResponse {
  status: string;
  results: number;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalOrders: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  data: {
    orders: Order[];
  };
}

export interface OrderStatsResponse {
  status: string;
  data: {
    totalOrders: number;
    totalRevenue: number;
    statusBreakdown: Array<{
      _id: string;
      count: number;
      totalValue: number;
    }>;
    monthlyStats: Array<{
      _id: { month: number; year: number };
      orders: number;
      revenue: number;
    }>;
  };
}
