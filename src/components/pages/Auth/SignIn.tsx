import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { SignInFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import SignInForm from "./forms/SignInForm";
import Logo from "@/components/layout/header/Logo";
import { useTheme } from "@/components/contexts/ThemeContext";
import { useAuth } from "@/components/hooks/useAuth";
import { toast } from "sonner";

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const { login, isLoading, error, isAuthenticated, clearAuthError } =
    useAuth();

  const [localLoading, setLocalLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.HOME);
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      toast.error("Sign In Failed", {
        description: error,
      });
      // Clear error after showing it
      const timer = setTimeout(() => {
        clearAuthError();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [error, clearAuthError]);

  const handleSignIn = async (data: SignInFormData) => {
    setLocalLoading(true);
    clearAuthError();

    try {
      console.log("Signing in with:", data);
      //Make api call here
      const result = await login({
        email: data.email,
        password: data.password,
      });
      //simulate loading delay
      // Check if login was successful
      if (result.meta.requestStatus === "fulfilled") {
        toast.success("Welcome!", {
          description: "You have successfully signed in.",
        });
        // Navigation will happen automatically due to useEffect above
      }

      //On succesful sign in, redirect to Home
      navigate(ROUTES.HOME);
    } catch (error) {
      console.error("Sign in failed:", error);
      //Handle error - show a toast notification
    } finally {
      setLocalLoading(false);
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
      <SignInForm
        onSubmit={handleSignIn}
        isLoading={isLoading || localLoading}
      />
    </div>
  );
};

export default SignIn;
