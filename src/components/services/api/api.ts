import axios from "axios";

const API_URL = "http:localhost:8000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - inject token if exists.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // or Redux selector later
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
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
