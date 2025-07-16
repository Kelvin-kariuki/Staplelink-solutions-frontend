import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import SignUpForm from "./forms/SignUpForm";
import Logo from "@/components/layout/header/Logo";
import { useTheme } from "@/components/contexts/ThemeContext";

interface SignUpFormData {
  fullName: string;
  email: string;
  password: string;
}

const SignUp: React.FC = () => {
  const navigate = useNavigate();
    const { isDarkMode } = useTheme();
  
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (data: SignUpFormData) => {
    setIsLoading(true);

    try {
      console.log("Signing up with:", data);
      //Make api call here

      //simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      //On succesful sign up, redirect to Sign In page
      navigate(ROUTES.SIGN_IN);
    } catch (error) {
      console.error("Sign up failed:", error);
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
      <SignUpForm onSubmit={handleSignUp} isLoading={isLoading} />
    </div>
  )
    
  
};

export default SignUp;
