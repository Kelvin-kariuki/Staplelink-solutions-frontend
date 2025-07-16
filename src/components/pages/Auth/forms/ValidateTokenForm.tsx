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
  validateTokenSchema,
  type ValidateTokenFormData,
  type ValidateTokenFormProps,
} from "../Auth.types";
import { ROUTES } from "@/components/routes/routeConstants";

const ValidateTokenForm: React.FC<ValidateTokenFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const navigate = useNavigate();

  const form = useForm<ValidateTokenFormData>({
    resolver: zodResolver(validateTokenSchema),
    defaultValues: { token: "" },
  });

  const handleSubmit = async (data: ValidateTokenFormData) => {
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        //Default behaviour
        console.log("Validate Token:", data);
        navigate(ROUTES.RESET_PASSWORD);
      }
    } catch (error) {
      console.error("Validate Token failed:", error);
    }
  };

  return (
    <div className="w-full max-w-md px-4 sm:px-6 lg:px-8">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl leading-tightest font-bold text-gray-900 dark:text-white">
            Verify Token
          </CardTitle>
          <CardDescription className="text-md leading-comfy text-gray-600 dark:text-gray-400">
            Enter the verification token sent to your email
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-6"
            >
              {/* Token Field */}
              <FormField
                control={form.control}
                name="token"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-md leading-comfy">Verification Token</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter verification token"
                        type="text"
                        disabled={isLoading}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                //   variant="ghost"
                type="submit"
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white text-md leading-comfy font-bold py-3"
                disabled={isLoading}
              >
                {isLoading ? "Verifying..." : "Verify Token"}
              </Button>
            </form>
          </Form>
          {/* Resend Token Link */}
          <div className="mt-6 text-center">
            <p className="text-base leading-comfy text-gray-600 dark:text-gray-400">Didn't receive the token? </p>
            <Link
              to={ROUTES.FORGOT_PASSWORD}
              className="text-blue-600 text-md leading-comfy hover:text-blue-500 font-medium transition-colors"
            >
              Resend Token
            </Link>
          </div>
          {/* Back to Sign in Link */}
          <div className="mt-4 text-center">
            <Link
              to={ROUTES.SIGN_IN}
              className="text-blue-600 text-lg leading-comfy hover:text-blue-500 font-medium transition-colors"
            >
              Back to Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ValidateTokenForm;
