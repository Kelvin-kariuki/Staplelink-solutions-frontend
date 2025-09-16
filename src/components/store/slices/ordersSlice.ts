import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  Order,
  OrderListResponse,
  OrderStatsResponse,
} from "@/components/pages/Orders/orders.types";
import ordersService from "@/components/services/orders/ordersService";

interface OrderState {
  currentOrder: Order | null;
  orders: Order[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalOrders: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  } | null;
  orderStats: OrderStatsResponse["data"] | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: OrderState = {
  currentOrder: null,
  orders: [],
  pagination: null,
  orderStats: null,
  isLoading: false,
  error: null,
};

//Thunks.
export const createOrder = createAsyncThunk<
  Order,
  void,
  { rejectValue: string }
>("order/create", async (_, { rejectWithValue }) => {
  try {
    const res = await ordersService.createOrder();
    return res.data.data.order;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const fetchMyOrders = createAsyncThunk<
  OrderListResponse["data"] & { pagination: OrderListResponse["pagination"] },
  { page?: number; limit?: number; status?: string } | undefined,
  { rejectValue: string }
>("order/fetchMyOrders", async (params, { rejectWithValue }) => {
  try {
    const res = await ordersService.getMyOrders(params);
    return {
      orders: res.data.data.orders,
      pagination: res.data.pagination,
    };
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const fetchOrder = createAsyncThunk<
  Order,
  string,
  { rejectValue: string }
>("order/fetch", async (orderId, { rejectWithValue }) => {
  try {
    const res = await ordersService.getOrder(orderId);
    return res.data.data.order;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const cancelOrder = createAsyncThunk<
  Order,
  string,
  { rejectValue: string }
>("order/cancel", async (orderId, { rejectWithValue }) => {
  try {
    const res = await ordersService.cancelOrder(orderId);
    return res.data.data.order;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

//Admin thunks.
export const fetchAllOrders = createAsyncThunk<
  OrderListResponse["data"] & { pagination: OrderListResponse["pagination"] },
  | {
      page?: number;
      limit?: number;
      status?: string;
      paymentStatus?: string;
      user?: string;
      startDate?: string;
      endDate?: string;
    }
  | undefined,
  { rejectValue: string }
>("order/fetchAllOrders", async (params, { rejectWithValue }) => {
  try {
    const res = await ordersService.getAllOrders(params);
    return {
      orders: res.data.data.orders,
      pagination: res.data.pagination,
    };
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const updateOrderStatus = createAsyncThunk<
  Order,
  { orderId: string; status: string },
  { rejectValue: string }
>("order/updateStatus", async ({ orderId, status }, { rejectWithValue }) => {
  try {
    const res = await ordersService.updateOrderStatus(orderId, status);
    return res.data.data.order;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

export const fetchOrderStats = createAsyncThunk<
  OrderStatsResponse["data"],
  void,
  { rejectValue: string }
>("order/fetchStats", async (_, { rejectWithValue }) => {
  try {
    const res = await ordersService.getOrderStats();
    return res.data.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setCurrentOrder(state, action: PayloadAction<Order>) {
      state.currentOrder = action.payload;
    },
    clearCurrentOrder(state) {
      state.currentOrder = null;
      state.error = null;
    },
    clearOrderState(state) {
      state.currentOrder = null;
      state.orders = [];
      state.pagination = null;
      state.orderStats = null;
      state.error = null;
      state.isLoading = false;
    },
    updateOrderInList(state, action: PayloadAction<Order>) {
      const orderIndex = state.orders.findIndex(
        (order) => order._id === action.payload._id
      );
      if (orderIndex !== -1) {
        state.orders[orderIndex] = action.payload;
      }

      if (state.currentOrder && state.currentOrder._id === action.payload._id) {
        state.currentOrder = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // createOrder.
      .addCase(createOrder.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(createOrder.fulfilled, (s, a) => {
        s.isLoading = false;
        s.currentOrder = a.payload;
      })
      .addCase(createOrder.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to create order";
      })

      // fetchMyOrders.
      .addCase(fetchMyOrders.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchMyOrders.fulfilled, (s, a) => {
        s.isLoading = false;
        s.orders = a.payload.orders;
        s.pagination = a.payload.pagination;
      })
      .addCase(fetchMyOrders.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch orders";
      })

      // fetchOrder.
      .addCase(fetchOrder.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchOrder.fulfilled, (s, a) => {
        s.isLoading = false;
        s.currentOrder = a.payload;
      })
      .addCase(fetchOrder.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch order";
      })

      // cancelOrder.
      .addCase(cancelOrder.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(cancelOrder.fulfilled, (s, a) => {
        s.isLoading = false;

        // Update current order if it matches.
        if (s.currentOrder && s.currentOrder._id === a.payload._id) {
          s.currentOrder = a.payload;
        }

        // Update order in orders array.
        const orderIndex = s.orders.findIndex(
          (order) => order._id === a.payload._id
        );
        if (orderIndex !== -1) {
          s.orders[orderIndex] = a.payload;
        }
      })
      .addCase(cancelOrder.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to cancel order";
      })

      // fetchAllOrders (Admin).
      .addCase(fetchAllOrders.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchAllOrders.fulfilled, (s, a) => {
        s.isLoading = false;
        s.orders = a.payload.orders;
        s.pagination = a.payload.pagination;
      })
      .addCase(fetchAllOrders.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch all orders";
      })

      // updateOrderStatus (Admin).
      .addCase(updateOrderStatus.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(updateOrderStatus.fulfilled, (s, a) => {
        s.isLoading = false;

        // Update current order if it matches.
        if (s.currentOrder && s.currentOrder._id === a.payload._id) {
          s.currentOrder = a.payload;
        }

        // Update order in orders array.
        const orderIndex = s.orders.findIndex(
          (order) => order._id === a.payload._id
        );
        if (orderIndex !== -1) {
          s.orders[orderIndex] = a.payload;
        }
      })
      .addCase(updateOrderStatus.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to update order status";
      })

      // fetchOrderStats (Admin).
      .addCase(fetchOrderStats.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchOrderStats.fulfilled, (s, a) => {
        s.isLoading = false;
        s.orderStats = a.payload;
      })
      .addCase(fetchOrderStats.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch order statistics";
      });
  },
});

export const {
  setCurrentOrder,
  clearCurrentOrder,
  clearOrderState,
  updateOrderInList,
} = ordersSlice.actions;

export default ordersSlice.reducer;
export type { OrderState };
