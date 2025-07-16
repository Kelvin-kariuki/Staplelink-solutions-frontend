import * as z from "zod";

// Zod schema for validation
export const signInSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export const signUpSchema = z
  .object({
    fullName: z
      .string()
      .min(1, "Full name is required")
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name must be less than 50 characters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters")
      .max(100, "Password must be less than 100 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export const validateTokenSchema = z.object({
  token: z.string().min(1, "Token is required"),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type SignInFormData = z.infer<typeof signInSchema>;

export type SignUpFormData = z.infer<typeof signUpSchema>;

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export type ValidateTokenFormData = z.infer<typeof validateTokenSchema>;

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export interface SignInFormProps {
  onSubmit?: (data: SignInFormData) => Promise<void>;
  isLoading?: boolean;
}

export interface SignUpFormProps {
  onSubmit?: (data: Omit<SignUpFormData, "confirmPassword">) => Promise<void>;
  isLoading?: boolean;
}

export interface ForgotPasswordFormProps {
  onSubmit?: (data: ForgotPasswordFormData) => Promise<void>;
  isLoading?: boolean;
}

export interface ValidateTokenFormProps {
  onSubmit?: (data: ValidateTokenFormData) => Promise<void>;
  isLoading?: boolean;
}

export interface ResetPasswordFormProps {
  onSubmit?: (data: ResetPasswordFormData) => Promise<void>;
  isLoading?: boolean;
  token?: string;
}
