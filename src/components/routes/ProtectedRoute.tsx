import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { ROUTES } from "./routeConstants";

interface ProtectedRouteProps {
  children: React.ReactNode;
  isAuthenticated?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  isAuthenticated = false,
}) => {
  const location = useLocation();

  if (!isAuthenticated) {
    //Redirect to sign in page with return url
    return <Navigate to={ROUTES.SIGN_IN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
