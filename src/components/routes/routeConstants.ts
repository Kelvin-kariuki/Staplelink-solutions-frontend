export const ROUTES = {
  HOME: "/",
  PRODUCTS_LIST: "/products-list",
  PRODUCT_DETAIL: "/products-list/:productId",
  ORDERS_LIST: "/orders-list",
  ORDER_DETAIL: "/orders-list/:orderId",
  ABOUT: "/about",
  CONTACT: "/contact",
  CART: "/cart",

  //Auth routes
  AUTH: "/auth",
  SIGN_IN: "/auth/signin",
  SIGN_UP: "/auth/signup",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  VALIDATE_TOKEN: "/auth/validate-token",

  //Error routes
  NOTFOUND: "/404",
  UNAUTHORIZED: "/401",
} as const;

//Helper function - generate dynamic routes
export const generateRoute = {
  productDetail: (id: string) => `/products-list/${id}`,
  orderDetail: (id: string) => `/orders-list/${id}`,
  resetPassword: (token: string) => `/auth/reset-password?token=${token}`,
  validateToken: (token: string) => `/auth/reset-password?token=${token}`,
};
