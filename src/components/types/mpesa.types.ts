export interface STKPushRequest {
  orderId: string;
  phoneNumber: string;
  amount: number;
  accountReference?: string;
  transactionDesc?: string;
}

export interface STKPushResponse {
  status: string;
  message: string;
  data: {
    paymentId: string;
    transactionRef: string;
    checkoutRequestId: string;
    responseCode: string;
    responseDescription: string;
    amount: number;
    phoneNumber: string;
  };
}

export interface PaymentStatusResponse {
  status: string;
  message: string;
  data: {
    paymentId: string;
    paymentStatus: string;
    resultCode: string;
    resultDescription: string;
    transactionId?: string;
    amount: number;
    isProcessing: boolean;
    createdAt: string;
    completedAt?: string;
  };
}

export interface Payment {
  _id: string;
  order: string;
  user: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  status: string;
  transactionRef: string;
  mpesaDetails: {
    phoneNumber: string;
    checkoutRequestId?: string;
    merchantRequestId?: string;
    transactionId?: string;
    accountReference?: string;
    transactionDesc?: string;
    resultCode?: string;
    resultDescription?: string;
  };
  createdAt: string;
  completedAt?: string;
}

export interface PaymentListResponse {
  status: string;
  results: number;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalPayments: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  data: {
    payments: Payment[];
  };
}
