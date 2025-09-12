import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { ForgotPasswordFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import ForgotPasswordForm from "./forms/ForgotPasswordForm";
import Logo from "@/components/layout/header/Logo";
import { useTheme } from "@/components/contexts/ThemeContext";
import { useAuth } from "@/components/hooks/useAuth";
import { useAppDispatch } from "@/components/store/hooks";
import {
  clearError,
  forgotPassword,
} from "@/components/store/slices/authSlice";
import { toast } from "sonner";

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isDarkMode } = useTheme();
  const { isLoading, error } = useAuth();

  // Clear error when component mounts
  useEffect(() => {
    if (error) {
      dispatch(clearError());
    }
  }, [dispatch]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error("Request Failed", {
        description: error,
      });
    }
  }, [error]);

  const handleForgotPassword = async (data: ForgotPasswordFormData) => {
    try {
      console.log("Requesting reset for:", data.email);

      const resultAction = await dispatch(
        forgotPassword({ email: data.email })
      );

      if (forgotPassword.fulfilled.match(resultAction)) {
        toast.success("Reset Email Sent", {
          description:
            "We’ve sent a password reset link to your email. Please check your inbox.",
        });
        // Navigate to token validation page
        navigate(ROUTES.VALIDATE_TOKEN);
      } else if (forgotPassword.rejected.match(resultAction)) {
        console.error("Forgot password failed:", resultAction.payload);
        // Error toast handled by useEffect
      }
    } catch (error) {
      console.error("Unexpected error during forgot password:", error);
      toast.error("An unexpected error occurred. Please try again.");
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
      <ForgotPasswordForm
        onSubmit={handleForgotPassword}
        isLoading={isLoading}
      />
    </div>
  );
};

export default ForgotPassword;
