export const ENV_CONFIG = {
  // API Configuration
  API_URL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  API_VERSION: "v1",

  // Environment
  NODE_ENV: import.meta.env.MODE || "development",
  IS_DEVELOPMENT: import.meta.env.DEV,
  IS_PRODUCTION: import.meta.env.PROD,

  // API Endpoints
  ENDPOINTS: {
    PRODUCTS: "/api/v1/products",
    USERS: "/api/v1/users",
    CART: "/api/v1/cart",
    ORDERS: "/api/v1/orders",
    PAYMENTS: "/api/v1/payments",
  },

  // Image Configuration
  IMAGES: {
    BASE_URL: import.meta.env.VITE_API_URL || "http://localhost:8000",
    PRODUCTS_PATH: "/public/img/products",
    DEFAULT_FALLBACK: "/public/img/default-product.jpg",
  },
};

// Helper functions for easy access
export const getApiUrl = (endpoint: string = "") => {
  return `${ENV_CONFIG.API_URL}${endpoint}`;
};

export const getProductImageUrl = (imageName: string) => {
  return `${ENV_CONFIG.IMAGES.BASE_URL}${ENV_CONFIG.IMAGES.PRODUCTS_PATH}/${imageName}`;
};

export const getFullApiEndpoint = (
  endpoint: keyof typeof ENV_CONFIG.ENDPOINTS
) => {
  return `${ENV_CONFIG.API_URL}${ENV_CONFIG.ENDPOINTS[endpoint]}`;
};

// Export individual values for backward compatibility
export const API_URL = ENV_CONFIG.API_URL;
export const IS_DEVELOPMENT = ENV_CONFIG.IS_DEVELOPMENT;
