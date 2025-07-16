import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { SignInFormData } from "./Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";
import SignInForm from "./forms/SignInForm";
import Logo from "@/components/layout/header/Logo";
import { useTheme } from "@/components/contexts/ThemeContext";

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (data: SignInFormData) => {
    setIsLoading(true);

    try {
      console.log("Signing in with:", data);
      //Make api call here

      //simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      //On succesful sign in, redirect to Home
      navigate(ROUTES.HOME);
    } catch (error) {
      console.error("Sign in failed:", error);
      //Handle error - show a toast notification
    } finally {
      setIsLoading(false);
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
