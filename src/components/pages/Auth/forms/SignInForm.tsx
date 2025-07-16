import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  signInSchema,
  type SignInFormData,
  type SignInFormProps,
} from "../Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";

const SignInForm: React.FC<SignInFormProps> = ({ onSubmit, isLoading }) => {
  const navigate = useNavigate();

  const form = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleSubmit = async (data: SignInFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        //Default behaviour
        console.log("Sign in with:", data);
        navigate(ROUTES.HOME);
      }
    } catch (error) {
      console.error("Sign in failed:", error);
    }
  };

  return (
    <div className="w-full max-w-md px-4 sm:px-6 lg:px-8">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl leading-tightest font-bold text-gray-900 dark:text-white">
            Welcome to StapleLink Solutions
          </CardTitle>
          <CardDescription className="text-md leading-comfy text-gray-600 dark:text-gray-400">
            Sign in to your account to continue
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Tab Navigation */}
          <div className="flex mb-8 border-b border-gray-200">
            <Link
              to={ROUTES.SIGN_UP}
              className="flex-1 py-2 px-4 text-center text-md leading-comfy text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-gray-300 transition-colors"
            >
              Sign Up
            </Link>
            <div className="flex-1 py-2 px-4 text-center text-md leading-comfy text-blue-600 font-medium border-b-2 border-blue-600">
              Sign In
            </div>
          </div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-6"
            >
              {/* Email/Username Field */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-md leading-comfy">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your email"
                        type="email"
                        disabled={isLoading}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Password Field */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-md leading-comfy">
                      Password
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your password"
                        type="password"
                        disabled={isLoading}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Forgot Password Link */}
              <div className="text-right">
                <Link
                  to={ROUTES.FORGOT_PASSWORD}
                  className="text-md text-blue-600 hover:text-blue-500 transition-colors"
                >
                  Forgot your password?
                </Link>
              </div>

              <Button
                //   variant="ghost"
                type="submit"
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white text-md leading-comfy font-bold py-3"
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </Form>
          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-base leading-comfy text-gray-600 dark:text-gray-400">
              Don't have an account?{" "}
            </p>
            <Link
              to={ROUTES.SIGN_UP}
              className="text-blue-600 text-lg leading-comfy hover:text-blue-500 font-medium transition-colors"
            >
              Sign up here
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignInForm;
