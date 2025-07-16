import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { ResetPasswordFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import ResetPasswordForm from "./forms/ResetPasswordForm";
import { useTheme } from "@/components/contexts/ThemeContext";
import Logo from "@/components/layout/header/Logo";

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const token = searchParams.get("token");

  const handleSignIn = async (data: ResetPasswordFormData) => {
    setIsLoading(true);

    try {
      console.log("Resetting Password for:", data);
      //Make api call here

      //simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      //On succesful request, redirect to Sign In
      navigate(ROUTES.SIGN_IN);
    } catch (error) {
      console.error("Reset Password failed:", error);
      //Handle error - show a toast notification
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div
        className={`mb-6 text-xl font-bold ${
          isDarkMode ? "text-white" : "text-blue-600"
        } hover:text-blue-500 transition-colors`}
      >
        <Logo />
      </div>
      <ResetPasswordForm
        onSubmit={handleSignIn}
        isLoading={isLoading}
        token={token || ""}
      />
    </div>
  );
};

export default ResetPassword;
