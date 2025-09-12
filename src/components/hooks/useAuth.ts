import { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type {
  ChangePasswordData,
  ForgotPasswordData,
  LoginCredentials,
  RegisterCredentials,
  ResetPasswordData,
} from "../store/user";
import {
  changePassword,
  clearAuth,
  clearError,
  forgotPassword,
  loginUser,
  registerUser,
  resetPassword,
  verifyResetToken,
} from "../store/slices/authSlice";
import { syncUserCart, clearCartAndUser } from "../store/slices/cartSlice";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const isAuthenticated = useMemo(() => !!auth.user, [auth.user]);
  const role = auth.user?.role ?? null;

  const isAdmin = useMemo(() => role === "admin", [role]);
  const isCustomer = useMemo(() => role === "user", [role]);
  const isManager = useMemo(() => role === "admin", [role]);

  //register
  const register = useCallback(
    async (credentials: RegisterCredentials) => {
      const result = await dispatch(registerUser(credentials));
      // If registration is successful, clear any existing cart and initialize empty cart.
      if (
        registerUser.fulfilled.match(result) &&
        result.payload?.data?.user?.id
      ) {
        dispatch(clearCartAndUser());
        await dispatch(syncUserCart(result.payload.data.user.id));
      }
      return result;
    },
    [dispatch]
  );

  //login
  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await dispatch(loginUser(credentials));
      // If login is successful, load user's cart.
      if (loginUser.fulfilled.match(result) && result.payload?.data?.user?.id) {
        dispatch(syncUserCart(result.payload.data.user.id));
      }
      return result;
    },
    [dispatch]
  );

  //logout
  const logout = useCallback(async () => {
    try {
      // Clear cart and user data.
      dispatch(clearCartAndUser());
      // Clear auth state.
      dispatch(clearAuth());

      return { success: true };
    } catch (error) {
      console.error("Logout error:", error);
      // Still clear local state even if API call fails.
      dispatch(clearCartAndUser());
      dispatch(clearAuth());
      return { success: false, error };
    }
  }, [dispatch]);

  //update password
  const updatePassword = useCallback(
    (passwordData: ChangePasswordData) => {
      return dispatch(changePassword(passwordData));
    },
    [dispatch]
  );

  //send forgot password
  const sendForgotPassword = useCallback(
    (forgotData: ForgotPasswordData) => {
      return dispatch(forgotPassword(forgotData));
    },
    [dispatch]
  );

  //send verify token.
  const sendVerifyToken = useCallback(
    (token: string) => {
      return dispatch(verifyResetToken(token));
    },
    [dispatch]
  );

  //reset password
  const sendResetPassword = useCallback(
    (token: string, resetData: ResetPasswordData) => {
      return dispatch(resetPassword({ token, data: resetData }));
    },
    [dispatch]
  );

  //clear Auth error
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  //clear Auth State
  const clearAuthState = useCallback(() => {
    dispatch(clearCartAndUser());
  }, [dispatch]);

  return {
    //handling state
    isAuthenticated,
    role,
    isAdmin,
    isCustomer,
    isManager,
    user: auth.user,
    token: auth.token,
    resetToken: auth.resetToken,
    isLoading: auth.isLoading,
    error: auth.error,
    sessionExpiry: auth.sessionExpiry,

    //handling actions
    login,
    register,
    logout,
    updatePassword,
    sendForgotPassword,
    sendVerifyToken,
    sendResetPassword,
    clearAuthError,
    clearAuthState,
  };
};
