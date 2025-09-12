import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { ValidateTokenFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import ValidateTokenForm from "./forms/ValidateTokenForm";
import { useTheme } from "@/components/contexts/ThemeContext";
import Logo from "@/components/layout/header/Logo";
import { useAuth } from "@/components/hooks/useAuth";
import { useAppDispatch } from "@/components/store/hooks";
import {
  clearError,
  verifyResetToken,
} from "@/components/store/slices/authSlice";
import { toast } from "sonner";

const ValidateToken: React.FC = () => {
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
      toast.error("Validation Failed", {
        description: error,
      });
    }
  }, [error]);

  const handleVerifyResetToken = async (data: ValidateTokenFormData) => {
    try {
      console.log("Verifying reset token for:", data.token);

      const resultAction = await dispatch(verifyResetToken(data.token));

      if (verifyResetToken.fulfilled.match(resultAction)) {
        toast.success("Token Verification succesful", {
          description:
            "Your reset token is valid. You may now reset your password.",
        });
        navigate(ROUTES.RESET_PASSWORD);
      } else if (verifyResetToken.rejected.match(resultAction)) {
        console.error("Token verification failed:", resultAction.payload);
      }
    } catch (error) {
      console.error("Unexpected error during token verification:", error);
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
      <ValidateTokenForm
        onSubmit={handleVerifyResetToken}
        isLoading={isLoading}
      />
    </div>
  );
};

export default ValidateToken;
