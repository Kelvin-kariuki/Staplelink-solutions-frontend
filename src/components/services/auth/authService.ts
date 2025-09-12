import axios, { type AxiosResponse } from "axios";
import type {
  ChangePasswordData,
  ForgotPasswordData,
  LoginCredentials,
  RegisterCredentials,
  ResetPasswordData,
  UpdateProfileData,
} from "@/components/store/user";

const API_URL = "http://localhost:8000/api/v1/users";

const authService = {
  //register endpoint.
  register: async (
    credentials: RegisterCredentials
  ): Promise<AxiosResponse<any>> => {
    return await axios.post(`${API_URL}/signup`, credentials);
  },

  //login endpoint.
  login: async (credentials: LoginCredentials): Promise<AxiosResponse<any>> => {
    return await axios.post(`${API_URL}/login`, credentials);
  },

  //logout
  logout: async (token: string | null): Promise<AxiosResponse<any>> => {
    return await axios.post(`${API_URL}/auth/logout`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  //refresh token
  refreshToken: async (
    refreshToken: string | null
  ): Promise<AxiosResponse<any>> => {
    return await axios.post(`${API_URL}/auth/refresh`, {
      refreshToken,
    });
  },

  //get current user
  getCurrentUser: async (token: string | null): Promise<AxiosResponse<any>> => {
    return await axios.get(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  //update profile
  updateProfile: async (
    profileData: UpdateProfileData,
    token: string | null
  ): Promise<AxiosResponse<any>> => {
    return await axios.put(`${API_URL}/auth/profile`, profileData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  //change password
  changePassword: async (
    passwordData: ChangePasswordData,
    token: string | null
  ): Promise<AxiosResponse<any>> => {
    return await axios.put(`${API_URL}/updatedMyPassword`, passwordData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  //forgot password
  forgotPassword: async (
    forgotData: ForgotPasswordData
  ): Promise<AxiosResponse<any>> => {
    return await axios.post(`${API_URL}/forgotPassword`, forgotData);
  },

  //validate password
  verifyResetToken: async (token: string): Promise<AxiosResponse<any>> => {
    return await axios.get(`${API_URL}/verifyResetToken/${token}`);
  },

  //reset password
  resetPassword: async (
    token: string,
    resetData: ResetPasswordData
  ): Promise<AxiosResponse<any>> => {
    return await axios.post(`${API_URL}/resetPassword/${token}`, resetData);
  },
};

export { authService };
