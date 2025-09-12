import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  AuthState,
  ChangePasswordData,
  ForgotPasswordData,
  LoginCredentials,
  RegisterCredentials,
  ResetPasswordData,
} from "../user";
import { currentAuthService } from "@/components/config/authConfig";

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
  sessionExpiry: null,
  resetToken: null,
};

export const registerUser = createAsyncThunk(
  "auth/register",
  async (credentials: RegisterCredentials, { rejectWithValue }) => {
    try {
      const res = await currentAuthService.register(credentials);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response.data.message || "Registration failed"
      );
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const res = await currentAuthService.login(credentials);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || "Login failed");
    }
  }
);

export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (passwordData: ChangePasswordData, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { auth: AuthState };
      const res = await currentAuthService.changePassword(
        passwordData,
        state.auth.token
      );
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response.data.message || "Password change failed"
      );
    }
  }
);

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (forgotData: ForgotPasswordData, { rejectWithValue }) => {
    try {
      const res = await currentAuthService.forgotPassword(forgotData);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response.data.message || "Password reset request failed"
      );
    }
  }
);

export const verifyResetToken = createAsyncThunk(
  "auth/verifyResetToken",
  async (token: string, { rejectWithValue }) => {
    try {
      const res = await currentAuthService.verifyResetToken(token);
      return res.data.message;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Invalid or expired token"
      );
    }
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (
    { token, data }: { token: string; data: ResetPasswordData },
    { rejectWithValue }
  ) => {
    try {
      const res = await currentAuthService.resetPassword(token, data);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Reset failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.sessionExpiry = null;
      state.error = null;
    },
    setSessionExpiry: (state, action: PayloadAction<number>) => {
      state.sessionExpiry = action.payload;
    },
    logout(state) {
      state.user = null;
      state.token = null;
    },
    clearResetToken: (state) => {
      state.resetToken = null;
    },
  },
  extraReducers: (builder) => {
    //Register
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const response = action.payload;
        if (response.data && response.data.user) {
          state.user = response.data.user;
        }

        if (response.token) {
          state.token = response.token;
        }
        state.sessionExpiry = action.payload.expiresAt;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    //login
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const response = action.payload;

        if (response.data && response.data.user) {
          state.user = response.data.user;
        }

        if (response.token) {
          state.token = response.token;
        }
        state.sessionExpiry = action.payload.expiresAt;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    //Change Password
    builder
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    //Forgot Password
    builder
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Verify Token
      .addCase(verifyResetToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.resetToken = action.meta.arg;
        console.log((state.resetToken = action.meta.arg));
      })
      .addCase(verifyResetToken.rejected, (state, action: any) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Reset Password
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
        state.resetToken = null;
      })
      .addCase(resetPassword.rejected, (state, action: any) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearError,
  clearAuth,
  setSessionExpiry,
  logout,
  clearResetToken,
} = authSlice.actions;
export default authSlice.reducer;
