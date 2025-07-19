export interface CartData {
  items: any[];
  totalAmount: number;
  totalQuantity: number;
  timestamp: number;
  userId: string;
}

export interface UserData {
  user: any;
  token: string;
  refreshToken?: string;
  isAuthenticated: boolean;
  sessionExpiry?: number;
}
