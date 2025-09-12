export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: "user" | "admin";
  address?: UserAddress;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;

  // Optional fields that might not always be returned from API.
  avatar?: string;
  passwordChangedAt?: string;
}

export interface UserAddress {
  street?: string;
  city?: string;
  county?: string;
  postalCode?: string;
  country?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  sessionExpiry: number | null;
  resetToken?: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  password: string;
  passwordConfirm: string;
}

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  passwordConfirm: string;
}
