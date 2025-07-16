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
import ProtectedRoute from "./ProtectedRoute";
import NotFound from "../pages/NotFound";
import ProductList from "../pages/Products/ProductList";
import CartPage from "../pages/Cart";

const AppRoutes: React.FC = () => {
  const isAuthenticated = false;

  return (
    <Routes>
      {/* Public Routes */}
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.PRODUCTS_LIST} element={<ProductList />} />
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
      <Route
        path={ROUTES.ORDERS_LIST}
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <div className="min-h-screen bg-gray-50">
              <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold text-blue-600">
                  Your Orders
                </h1>
                <p className="text-lg text-gray-700 mt-4">Make an order</p>
              </div>
            </div>
          </ProtectedRoute>
        }
      />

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
