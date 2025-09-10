import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { SignInFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import SignInForm from "./forms/SignInForm";
import Logo from "@/components/layout/header/Logo";
import { useTheme } from "@/components/contexts/ThemeContext";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import { clearError, loginUser } from "@/components/store/slices/authSlice";

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const dispatch = useAppDispatch();
  const { isLoading, error, user, token } = useAppSelector(
    (state) => state.auth
  );

  // Clear error when component mounts
  useEffect(() => {
    if (error) {
      dispatch(clearError());
    }
  }, [dispatch]);

  // Handle successful login - redirect to home
  useEffect(() => {
    if (user && token) {
      toast.success("Welcome!", {
        description: "You have successfully signed in.",
      });
      navigate(ROUTES.HOME);
    }
  }, [user, token, navigate]);

  // Handle login errors
  useEffect(() => {
    if (error) {
      toast.error("Sign In Failed", {
        description: error,
      });
    }
  }, [error]);

  const handleSignIn = async (data: SignInFormData) => {
    try {
      console.log("Signing in with:", data);

      // Dispatch the login action
      const resultAction = await dispatch(
        loginUser({
          email: data.email,
          password: data.password,
        })
      );

      // Check if login was successful
      if (loginUser.fulfilled.match(resultAction)) {
        console.log("Login successful:", resultAction.payload);
        // Success is handled by useEffect above
      } else if (loginUser.rejected.match(resultAction)) {
        console.error("Login failed:", resultAction.payload);
        // Error is handled by useEffect above
      }
    } catch (error) {
      console.error("Unexpected error during sign in:", error);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      {/* Logo above form */}
      <div
        className={`mb-6 text-xl font-bold ${
          isDarkMode ? "text-white" : "text-blue-600"
        } hover:text-blue-500 transition-colors`}
      >
        <Logo />
      </div>

      {/* Form */}
      <SignInForm onSubmit={handleSignIn} isLoading={isLoading} />
    </div>
  );
};

export default SignIn;
