export interface OrderItem {
  product: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  total: number;
  _id?: string;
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

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface Payment {
  _id: string;
  order: string;
  amount: number;
  method: string;
  status: string;
  transactionId?: string;
  createdAt: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string | User;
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
  payment?: Payment;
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

export interface OrderResponse {
  status: string;
  data: {
    order: Order;
  };
}

export interface CreateOrderResponse {
  status: string;
  message: string;
  data: {
    order: Order;
  };
}

export interface OrderStats {
  _id: string;
  count: number;
  totalValue: number;
}

export interface MonthlyStats {
  _id: {
    month: number;
    year: number;
  };
  orders: number;
  revenue: number;
}

export interface OrderStatsResponse {
  status: string;
  data: {
    totalOrders: number;
    totalRevenue: number;
    statusBreakdown: OrderStats[];
    monthlyStats: MonthlyStats[];
  };
}

export interface OrderQueryParams {
  page?: number;
  limit?: number;
  status?: string;
}

export interface AdminOrderQueryParams extends OrderQueryParams {
  paymentStatus?: string;
  user?: string;
  startDate?: string;
  endDate?: string;
}
