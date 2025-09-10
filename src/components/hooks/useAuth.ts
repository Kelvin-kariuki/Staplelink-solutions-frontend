import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type {
  ChangePasswordData,
  ForgotPasswordData,
  LoginCredentials,
  RegisterCredentials,
} from "../store/user";
import {
  changePassword,
  clearAuth,
  clearError,
  forgotPassword,
  loginUser,
  registerUser,
} from "../store/slices/authSlice";
import { syncUserCart, clearCartAndUser } from "../store/slices/cartSlice";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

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
    user: auth.user,
    token: auth.token,
    isLoading: auth.isLoading,
    error: auth.error,
    sessionExpiry: auth.sessionExpiry,

    //handling actions
    login,
    register,
    logout,
    updatePassword,
    sendForgotPassword,
    clearAuthError,
    clearAuthState,
  };
};
