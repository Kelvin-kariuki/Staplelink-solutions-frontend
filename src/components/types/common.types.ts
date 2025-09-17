import type { ReactNode } from "react";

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

export interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  onSubmit: () => void;
  submitText?: string;
  isLoading?: boolean;
}

export interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  itemName?: string;
  isLoading?: boolean;
}

export interface CancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string | ReactNode;
  itemName?: string;
  isLoading?: boolean;
}
