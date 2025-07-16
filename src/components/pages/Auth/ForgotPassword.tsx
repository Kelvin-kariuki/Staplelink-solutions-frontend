import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ForgotPasswordFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import ForgotPasswordForm from "./forms/ForgotPasswordForm";
import Logo from "@/components/layout/header/Logo";
import { useTheme } from "@/components/contexts/ThemeContext";

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);

    try {
      console.log("Forgetting Password for:", data);
      //Make api call here

      //simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      //On succesful request, redirect to Validate Token
      navigate(ROUTES.VALIDATE_TOKEN);
    } catch (error) {
      console.error("Forgot Password failed:", error);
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
      <ForgotPasswordForm onSubmit={handleSignIn} isLoading={isLoading} />
    </div>
  );
};

export default ForgotPassword;
