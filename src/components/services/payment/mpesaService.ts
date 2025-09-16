import type { AxiosResponse } from "axios";
import api from "../api/api";
import type {
  Payment,
  PaymentListResponse,
  PaymentStatusResponse,
  STKPushRequest,
  STKPushResponse,
} from "@/components/types/mpesa.types";

const mpesaService = {
  initiateSTKPush: async (
    paymentData: STKPushRequest
  ): Promise<AxiosResponse<STKPushResponse>> =>
    api.post("/payments/stk-push", paymentData),

  queryPaymentStatus: async (
    paymentId: string
  ): Promise<AxiosResponse<PaymentStatusResponse>> =>
    api.get(`/payments/${paymentId}/status`),

  getPayment: async (
    paymentId: string
  ): Promise<AxiosResponse<{ status: string; data: { payment: Payment } }>> =>
    api.get(`/payments/${paymentId}`),

  getUserPayments: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<AxiosResponse<PaymentListResponse>> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.status) queryParams.append("status", params.status);

    const queryString = queryParams.toString();
    return api.get(
      `/payments/my-payments${queryString ? `?${queryString}` : ""}`
    );
  },

  cancelPayment: async (
    paymentId: string
  ): Promise<
    AxiosResponse<{
      status: string;
      message: string;
      data: {
        paymentId: string;
        status: string;
        transactionRef: string;
      };
    }>
  > => api.patch(`/payments/${paymentId}/cancel`),
};

export default mpesaService;
