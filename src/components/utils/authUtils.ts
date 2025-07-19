export const isTokenExpired = (expiryTime: number | null): boolean => {
  if (!expiryTime) return true;
  return Date.now() >= expiryTime;
};

export const shouldRefreshToken = (expiryTime: number | null): boolean => {
  if (!expiryTime) return false;
  // Refresh token if it expires within 5 minutes
  return Date.now() >= expiryTime - 5 * 60 * 1000;
};

export const getTokenFromStorage = (): string | null => {
  return localStorage.getItem("token");
};

export const setTokenToStorage = (token: string): void => {
  localStorage.setItem("token", token);
};

export const removeTokenFromStorage = (): void => {
  localStorage.removeItem("token");
};
