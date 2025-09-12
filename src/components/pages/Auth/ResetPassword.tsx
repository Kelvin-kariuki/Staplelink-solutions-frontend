import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { ResetPasswordFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import ResetPasswordForm from "./forms/ResetPasswordForm";
import { useTheme } from "@/components/contexts/ThemeContext";
import Logo from "@/components/layout/header/Logo";
import { useAuth } from "@/components/hooks/useAuth";
import { useAppDispatch } from "@/components/store/hooks";
import { clearError, resetPassword } from "@/components/store/slices/authSlice";
import { toast } from "sonner";

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isDarkMode } = useTheme();

  const { resetToken, isLoading, error } = useAuth();

  // Clear error when component mounts
  useEffect(() => {
    if (error) {
      dispatch(clearError());
    }
  }, [dispatch]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error("Reset Password Failed", {
        description: error,
      });
    }
  }, [error]);

  const handleResetPassword = async (data: ResetPasswordFormData) => {
    console.log("reset Token", resetToken)
    if (!resetToken) {
      toast.error("Invalid or expired reset link. Please try again.");
      navigate(ROUTES.VALIDATE_TOKEN);
      return;
    }

    try {
      const resultAction = await dispatch(
        resetPassword({
          token: resetToken,
          data: {
            password: data.password,
            passwordConfirm: data.passwordConfirm,
          },
        })
      );

      if (resetPassword.fulfilled.match(resultAction)) {
        toast.success("Password reset successful", {
          description: "You can now sign in with your new password.",
        });
        navigate(ROUTES.SIGN_IN);
      }
    } catch (err) {
      console.error("Reset Password failed:", err);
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
        onSubmit={handleResetPassword}
        isLoading={isLoading}
        token={resetToken || ""}
      />
    </div>
  );
};

export default ResetPassword;
