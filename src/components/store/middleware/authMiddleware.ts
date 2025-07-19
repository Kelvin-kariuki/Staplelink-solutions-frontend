import { type Middleware } from '@reduxjs/toolkit';
import type { RootState, AppDispatch } from '../store';
import { shouldRefreshToken } from '@/components/utils/authUtils';
import { refreshToken } from '../slices/authSlice';

export const authMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  const result = next(action);
  
  // Check if we need to refresh token after each action
  const state = store.getState();
  const { token, refreshToken: refresh, sessionExpiry, isAuthenticated } = state.auth;
  
  if (isAuthenticated && token && refresh && shouldRefreshToken(sessionExpiry)) {
    // Dispatch refresh token action
    (store.dispatch as AppDispatch)(refreshToken());
  }
  
  return result;
};