import axios from "axios";

const API_URL = "http://localhost:8000/api/v1";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  try {
    // Dynamic import works in browser and avoids circular dependency.
    const { store } = await import("@/components/store/store");
    const token = store.getState().auth?.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.warn("Could not access store for token:", error);
  }
  return config;
});

// Response interceptor - handle 401, etc.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Optionally dispatch logout or redirect
      console.warn("Unauthorized, logging out...");
    }
    return Promise.reject(error);
  }
);

export default api;