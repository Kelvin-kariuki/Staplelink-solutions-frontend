import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import { ROUTES } from "./routeConstants";
import About from "../pages/About";
import Contact from "../pages/Contact";
import PublicRoute from "./PublicRoute";
import {
  ForgotPassword,
  ResetPassword,
  SignIn,
  SignUp,
  ValidateToken,
} from "../pages/Auth";
// import ProtectedRoute from "./ProtectedRoute";
import NotFound from "../pages/NotFound";
import ProductList from "../pages/Products/ProductList";
import CartPage from "../pages/Cart";
import ProductDetail from "../pages/Products/ProductDetails";
import OrderList from "../pages/Orders/OrderList";
import OrderDetails from "../pages/Orders/OrderDetails";

const AppRoutes: React.FC = () => {
  const isAuthenticated = true;

  return (
    <Routes>
      {/* Public Routes */}
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.PRODUCTS_LIST} element={<ProductList />} />
      <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
      <Route path={ROUTES.ORDERS_LIST} element={<OrderList />} />
      <Route path={ROUTES.ORDER_DETAIL} element={<OrderDetails />} />
      <Route path={ROUTES.ABOUT} element={<About />} />
      <Route path={ROUTES.CONTACT} element={<Contact />} />
      <Route path={ROUTES.CART} element={<CartPage />} />

      {/* Auth Routes - Only accesible when not authenticated */}
      <Route
        path={ROUTES.SIGN_IN}
        element={
          <PublicRoute isAuthenticated={isAuthenticated}>
            <SignIn />
          </PublicRoute>
        }
      />
      <Route
        path={ROUTES.SIGN_UP}
        element={
          <PublicRoute isAuthenticated={isAuthenticated}>
            <SignUp />
          </PublicRoute>
        }
      />
      <Route
        path={ROUTES.FORGOT_PASSWORD}
        element={
          <PublicRoute isAuthenticated={isAuthenticated}>
            <ForgotPassword />
          </PublicRoute>
        }
      />
      <Route
        path={ROUTES.VALIDATE_TOKEN}
        element={
          <PublicRoute isAuthenticated={isAuthenticated}>
            <ValidateToken />
          </PublicRoute>
        }
      />
      <Route
        path={ROUTES.RESET_PASSWORD}
        element={
          <PublicRoute isAuthenticated={isAuthenticated}>
            <ResetPassword />
          </PublicRoute>
        }
      />

      {/* Protected Routes - only accesible when authenticated */}
      {/* <Route
        path={ROUTES.ORDERS_LIST}
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <OrderList />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.ORDER_DETAIL}
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <OrderDetails />
          </ProtectedRoute>
        }
      /> */}

      {/* Redirect /auth to /auth/signin */}
      <Route
        path={ROUTES.AUTH}
        element={<Navigate to={ROUTES.SIGN_IN} replace />}
      />

      {/* 404 Route */}
      <Route path={ROUTES.NOTFOUND} element={<NotFound />} />

      {/* Catch all route - redirect to 404 */}
      <Route path="*" element={<Navigate to={ROUTES.NOTFOUND} replace />} />
    </Routes>
  );
};

export default AppRoutes;
