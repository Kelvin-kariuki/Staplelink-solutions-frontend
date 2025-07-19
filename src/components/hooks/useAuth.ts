import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type {
  ChangePasswordData,
  ForgotPasswordData,
  LoginCredentials,
  RegisterCredentials,
  ResetPasswordData,
  UpdateProfileData,
} from "../store/user";
import {
  changePassword,
  clearError,
  forgotPassword,
  getCurrentUser,
  loginUser,
  logoutUser,
  refreshToken,
  registerUser,
  resetPassword,
  updateProfile,
  validateResetToken,
} from "../store/slices/authSlice";
import {
  syncUserCart,
  saveUserCart,
  clearCartAndUser,
} from "../store/slices/cartSlice";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const cart = useAppSelector((state) => state.cart);

  //login
  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await dispatch(loginUser(credentials));
      // If login is successful, load user's cart
      if (
        result.meta.requestStatus === "fulfilled" &&
        result.payload?.user?.id
      ) {
        dispatch(syncUserCart(result.payload.user.id));
      }
      return result;
    },
    [dispatch]
  );

  //register
  const register = useCallback(
    async (credentials: RegisterCredentials) => {
      const result = await dispatch(registerUser(credentials));
      // If registration is successful, clear any existing cart and initialize empty cart
      if (
        result.meta.requestStatus === "fulfilled" &&
        result.payload?.user?.id
      ) {
        // Clear cart completely and set new user
        dispatch(clearCartAndUser());
        await dispatch(syncUserCart(result.payload.user.id));
      }
      return result;
    },
    [dispatch]
  );

  //logout
  const logout = useCallback(async () => {
    try {
      // Save current cart to user's storage before logging out
      if (auth.user?.id && cart.items.length > 0) {
        console.log(`Saving cart for user ${auth.user.id} before logout`);
        await dispatch(saveUserCart(auth.user.id));
      }

      // Clear cart from current state and reset user reference
      dispatch(clearCartAndUser());

      // Logout user
      const result = await dispatch(logoutUser());

      return result;
    } catch (error) {
      console.error("Error during logout:", error);
      // Still clear the cart even if save fails
      dispatch(clearCartAndUser());
      return dispatch(logoutUser());
    }
  }, [dispatch, auth.user?.id, cart.items.length]);

  //refresh
  const refresh = useCallback(() => {
    return dispatch(refreshToken());
  }, [dispatch]);

  //get user
  const getUser = useCallback(async () => {
    const result = await dispatch(getCurrentUser());
    // If user is retrieved successfully, load their cart
    if (result.meta.requestStatus === "fulfilled" && result.payload?.id) {
      dispatch(syncUserCart(result.payload.id));
    }
    return result;
  }, [dispatch]);

  //update user profile
  const updateUserProfile = useCallback(
    (profileData: UpdateProfileData) => {
      return dispatch(updateProfile(profileData));
    },
    [dispatch]
  );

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

  //validate token
  const validateToken = useCallback(
    (token: string) => {
      return dispatch(validateResetToken(token));
    },
    [dispatch]
  );

  //reset token
  const resetUserPassword = useCallback(
    (resetData: ResetPasswordData) => {
      return dispatch(resetPassword(resetData));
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
    isAuthenticated: auth.isAuthenticated,
    isAdmin: auth.user?.isAdmin || false, // Derive isAdmin from user object
    error: auth.error,
    sessionExpiry: auth.sessionExpiry,

    //handling actions
    login,
    register,
    logout,
    refresh,
    getUser,
    updateUserProfile,
    updatePassword,
    sendForgotPassword,
    validateToken,
    resetUserPassword,
    clearAuthError,
    clearAuthState,
  };
};
