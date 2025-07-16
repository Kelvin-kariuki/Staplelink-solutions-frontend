import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ValidateTokenFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import ValidateTokenForm from "./forms/ValidateTokenForm";
import { useTheme } from "@/components/contexts/ThemeContext";
import Logo from "@/components/layout/header/Logo";

const ValidateToken: React.FC = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (data: ValidateTokenFormData) => {
    setIsLoading(true);

    try {
      console.log("Validating Token:", data);
      //Make api call here

      //simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      //On succesful request, redirect to Reset Password
      navigate(ROUTES.RESET_PASSWORD);
    } catch (error) {
      console.error("Validate Token failed:", error);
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
      <ValidateTokenForm onSubmit={handleSignIn} isLoading={isLoading} />
    </div>
  );
};

export default ValidateToken;
