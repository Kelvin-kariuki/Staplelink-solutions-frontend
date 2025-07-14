import React from "react";
import { Navigate } from "react-router-dom";
import { ROUTES } from "./routeConstants";

interface PublicRouteProps {
  children: React.ReactNode;
  isAuthenticated?: boolean;
  redirectTo?: string;
}

const PublicRoute: React.FC<PublicRouteProps> = ({
  children,
  isAuthenticated = false,
  redirectTo = ROUTES.HOME,
}) => {
  //If user is authenticated and trying to access auth pages, redirect them
  if (isAuthenticated) {
    //Redirect to sign in page with return url
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
};

export default PublicRoute;
