import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/components/routes/routeConstants";
import SignUpForm from "./forms/SignUpForm";
import Logo from "@/components/layout/header/Logo";
import { useTheme } from "@/components/contexts/ThemeContext";
import { useAppDispatch, useAppSelector } from "@/components/store/hooks";
import { clearError, registerUser } from "@/components/store/slices/authSlice";

interface SignUpFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const dispatch = useAppDispatch();
  const { isLoading, error, user, token } = useAppSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (error) {
      dispatch(clearError());
    }
  }, [dispatch]);

  useEffect(() => {
    if (user && token) {
      // toast.success("Account created successfully! Welcome!");
      navigate(ROUTES.HOME);
    }
  }, [user, token, navigate]);

  // Handle registration errors
  useEffect(() => {
    if (error) {
      console.error("Registration error:", error);
      // toast.error(error);
    }
  }, [error]);

  const handleSignUp = async (data: SignUpFormData, resetForm?: () => void) => {
    try {
      console.log("Signing up with:", data);
      // Dispatch the registration action
      const resultAction = await dispatch(registerUser(data));
      // Check if registration was successful
      if (registerUser.fulfilled.match(resultAction)) {
        // Success is handled by useEffect above
        console.log("Registration successful:", resultAction.payload);
        // Clear the form
        if (resetForm) {
          resetForm();
        }
      } else if (registerUser.rejected.match(resultAction)) {
        // Error is handled by useEffect above
        console.error("Registration failed:", resultAction.payload);
      }
    } catch (error) {
      console.error("Unexpected error during sign up:", error);
      // toast.error("An unexpected error occurred. Please try again.");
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
  );
};

export default SignUp;
