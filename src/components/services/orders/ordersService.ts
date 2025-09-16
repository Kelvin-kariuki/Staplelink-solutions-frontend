import type { AxiosResponse } from "axios";
import api from "../api/api";
import type {
  Order,
  OrderListResponse,
  OrderStatsResponse,
} from "@/components/pages/Orders/orders.types";

const ordersService = {
  createOrder: async (): Promise<
    AxiosResponse<{ status: string; message: string; data: { order: Order } }>
  > => api.post("/orders/"),

  getMyOrders: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<AxiosResponse<OrderListResponse>> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.status) queryParams.append("status", params.status);

    const queryString = queryParams.toString();
    return api.get(`/orders/my-orders${queryString ? `?${queryString}` : ""}`);
  },

  getOrder: async (
    orderId: string
  ): Promise<AxiosResponse<{ status: string; data: { order: Order } }>> =>
    api.get(`/orders/${orderId}`),

  cancelOrder: async (
    orderId: string
  ): Promise<
    AxiosResponse<{ status: string; message: string; data: { order: Order } }>
  > => api.patch(`/orders/${orderId}`),

  // Admin endpoints
  getAllOrders: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    paymentStatus?: string;
    user?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<AxiosResponse<OrderListResponse>> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.status) queryParams.append("status", params.status);
    if (params?.paymentStatus)
      queryParams.append("paymentStatus", params.paymentStatus);
    if (params?.user) queryParams.append("user", params.user);
    if (params?.startDate) queryParams.append("startDate", params.startDate);
    if (params?.endDate) queryParams.append("endDate", params.endDate);

    const queryString = queryParams.toString();
    return api.get(`/orders/admin/all${queryString ? `?${queryString}` : ""}`);
  },

  updateOrderStatus: async (
    orderId: string,
    status: string
  ): Promise<
    AxiosResponse<{ status: string; message: string; data: { order: Order } }>
  > => api.patch(`/orders/admin/${orderId}/status`, { status }),

  getOrderStats: async (): Promise<AxiosResponse<OrderStatsResponse>> =>
    api.get("/orders/admin/stats"),
};

export default ordersService;
