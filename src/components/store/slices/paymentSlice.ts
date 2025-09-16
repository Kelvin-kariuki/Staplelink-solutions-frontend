import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  Payment,
  PaymentListResponse,
  STKPushRequest,
} from "@/components/types/mpesa.types";
import mpesaService from "@/components/services/payment/mpesaService";

interface PaymentState {
  currentPayment: Payment | null;
  payments: Payment[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalPayments: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  } | null;
  isLoading: boolean;
  isStatusLoading: boolean;
  error: string | null;
  lastStatusCheck?: string | null;
}

const initialState: PaymentState = {
  currentPayment: null,
  payments: [],
  pagination: null,
  isLoading: false,
  isStatusLoading: false,
  error: null,
  lastStatusCheck: null,
};

//Thunks.
export const initiatePayment = createAsyncThunk<
  Payment,
  STKPushRequest,
  { rejectValue: string }
>("payment/initiate", async (paymentData, { rejectWithValue }) => {
  try {
    const res = await mpesaService.initiateSTKPush(paymentData);
    // Create a payment object from the response
    const payment: Payment = {
      _id: res.data.data.paymentId,
      order: paymentData.orderId,
      user: "", // Will be filled by backend
      amount: res.data.data.amount,
      currency: "KES",
      paymentMethod: "mpesa_stk",
      status: "processing",
      transactionRef: res.data.data.transactionRef,
      mpesaDetails: {
        phoneNumber: res.data.data.phoneNumber,
        checkoutRequestId: res.data.data.checkoutRequestId,
        accountReference: paymentData.accountReference,
        transactionDesc: paymentData.transactionDesc,
      },
      createdAt: new Date().toISOString(),
    };
    return payment;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const checkPaymentStatus = createAsyncThunk<
  Payment,
  string,
  { rejectValue: string }
>("payment/checkStatus", async (paymentId, { rejectWithValue }) => {
  try {
    const res = await mpesaService.queryPaymentStatus(paymentId);
    const statusData = res.data.data;

    // Create updated payment object from status response
    const updatedPayment: Payment = {
      _id: statusData.paymentId,
      order: "", // Will be populated if needed
      user: "",
      amount: statusData.amount,
      currency: "KES",
      paymentMethod: "mpesa_stk",
      status: statusData.paymentStatus,
      transactionRef: "",
      mpesaDetails: {
        phoneNumber: "",
        transactionId: statusData.transactionId,
        resultCode: statusData.resultCode,
        resultDescription: statusData.resultDescription,
      },
      createdAt: statusData.createdAt,
      completedAt: statusData.completedAt,
    };

    return updatedPayment;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const fetchPayment = createAsyncThunk<
  Payment,
  string,
  { rejectValue: string }
>("payment/fetch", async (paymentId, { rejectWithValue }) => {
  try {
    const res = await mpesaService.getPayment(paymentId);
    return res.data.data.payment;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const fetchUserPayments = createAsyncThunk<
  PaymentListResponse["data"] & {
    pagination: PaymentListResponse["pagination"];
  },
  { page?: number; limit?: number; status?: string } | undefined,
  { rejectValue: string }
>("payment/fetchUserPayments", async (params, { rejectWithValue }) => {
  try {
    const res = await mpesaService.getUserPayments(params);
    return {
      payments: res.data.data.payments,
      pagination: res.data.pagination,
    };
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const cancelPayment = createAsyncThunk<
  { paymentId: string; status: string },
  string,
  { rejectValue: string }
>("payment/cancel", async (paymentId, { rejectWithValue }) => {
  try {
    const res = await mpesaService.cancelPayment(paymentId);
    return {
      paymentId: res.data.data.paymentId,
      status: res.data.data.status,
    };
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    setCurrentPayment(state, action: PayloadAction<Payment>) {
      state.currentPayment = action.payload;
    },
    clearCurrentPayment(state) {
      state.currentPayment = null;
      state.error = null;
    },
    clearPaymentState(state) {
      state.currentPayment = null;
      state.payments = [];
      state.pagination = null;
      state.error = null;
      state.isLoading = false;
      state.isStatusLoading = false;
    },
    updatePaymentStatus(
      state,
      action: PayloadAction<{
        paymentId: string;
        status: string;
        resultDescription?: string;
      }>
    ) {
      const { paymentId, status, resultDescription } = action.payload;

      if (state.currentPayment && state.currentPayment._id === paymentId) {
        state.currentPayment.status = status;
        if (resultDescription) {
          state.currentPayment.mpesaDetails.resultDescription =
            resultDescription;
        }
        if (status === "completed") {
          state.currentPayment.completedAt = new Date().toISOString();
        }
      }

      const paymentIndex = state.payments.findIndex((p) => p._id === paymentId);
      if (paymentIndex !== -1) {
        state.payments[paymentIndex].status = status;
        if (resultDescription) {
          state.payments[paymentIndex].mpesaDetails.resultDescription =
            resultDescription;
        }
        if (status === "completed") {
          state.payments[paymentIndex].completedAt = new Date().toISOString();
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // initiatePayment
      .addCase(initiatePayment.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(initiatePayment.fulfilled, (s, a) => {
        s.isLoading = false;
        s.currentPayment = a.payload;
      })
      .addCase(initiatePayment.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to initiate payment";
      })

      // checkPaymentStatus.
      .addCase(checkPaymentStatus.pending, (s) => {
        s.isStatusLoading = true;
      })
      .addCase(checkPaymentStatus.fulfilled, (s, a) => {
        s.isStatusLoading = false;
        s.lastStatusCheck = new Date().toISOString();

        // Update current payment if it matches.
        if (s.currentPayment && s.currentPayment._id === a.payload._id) {
          s.currentPayment.status = a.payload.status;
          s.currentPayment.mpesaDetails = {
            ...s.currentPayment.mpesaDetails,
            ...a.payload.mpesaDetails,
          };
          if (a.payload.completedAt) {
            s.currentPayment.completedAt = a.payload.completedAt;
          }
        }
      })
      .addCase(checkPaymentStatus.rejected, (s, a) => {
        s.isStatusLoading = false;
        s.error = a.payload ?? "Failed to check payment status";
      })

      // fetchPayment
      .addCase(fetchPayment.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchPayment.fulfilled, (s, a) => {
        s.isLoading = false;
        s.currentPayment = a.payload;
      })
      .addCase(fetchPayment.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch payment";
      })

      // fetchUserPayments
      .addCase(fetchUserPayments.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchUserPayments.fulfilled, (s, a) => {
        s.isLoading = false;
        s.payments = a.payload.payments;
        s.pagination = a.payload.pagination;
      })
      .addCase(fetchUserPayments.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch payments";
      })

      // cancelPayment.
      .addCase(cancelPayment.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(cancelPayment.fulfilled, (s, a) => {
        s.isLoading = false;

        // Update current payment if it matches.
        if (s.currentPayment && s.currentPayment._id === a.payload.paymentId) {
          s.currentPayment.status = a.payload.status;
        }

        // Update payment in payments array.
        const paymentIndex = s.payments.findIndex(
          (p) => p._id === a.payload.paymentId
        );
        if (paymentIndex !== -1) {
          s.payments[paymentIndex].status = a.payload.status;
        }
      })
      .addCase(cancelPayment.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to cancel payment";
      });
  },
});

export const {
  setCurrentPayment,
  clearCurrentPayment,
  clearPaymentState,
  updatePaymentStatus,
} = paymentSlice.actions;

export default paymentSlice.reducer;
export type { PaymentState };
