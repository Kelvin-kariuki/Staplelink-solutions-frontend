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
  forgotPasswordSchema,
  type ForgotPasswordFormData,
  type ForgotPasswordFormProps,
} from "../Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";

const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const navigate = useNavigate();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const handleSubmit = async (data: ForgotPasswordFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        //Default behaviour
        console.log("Forgot password for:", data);
        navigate(ROUTES.VALIDATE_TOKEN);
      }
    } catch (error) {
      console.error("Forgot password failed:", error);
    }
  };

  return (
    <div className="w-full max-w-md px-4 sm:px-6 lg:px-8">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl leading-tightest font-bold text-gray-900 dark:text-white">
            Forgot Password
          </CardTitle>
          <CardDescription className="text-md leading-comfy text-gray-600 dark:text-gray-400">
            Enter your email address and we'll send you a link to reset your
            password.
          </CardDescription>
        </CardHeader>
        <CardContent>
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

              <Button
                type="submit"
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white text-md leading-comfy font-bold py-3"
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>
          </Form>
          {/* Sign in Link */}
          <div className="mt-6 text-center">
            <p className="text-base text-gray-600 dark:text-gray-400">Remember your password? </p>
            <Link
              to={ROUTES.SIGN_IN}
              className="text-blue-600 text-lg leading-comfy hover:text-blue-500 font-medium transition-colors"
            >
              Sign in here
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPasswordForm;
