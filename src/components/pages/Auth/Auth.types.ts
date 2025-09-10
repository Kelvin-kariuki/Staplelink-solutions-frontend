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
    firstName: z
      .string()
      .min(1, "First name is required")
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name must be less than 50 characters"),
    lastName: z
      .string()
      .min(1, "Last name is required")
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name must be less than 50 characters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters")
      .max(100, "Password must be less than 100 characters"),
    passwordConfirm: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Passwords do not match",
    path: ["passwordConfirm"],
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
    passwordConfirm: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Passwords don't match",
    path: ["passwordConfirm"],
  });

export type SignInFormData = z.infer<typeof signInSchema>;

export type SignUpFormData = z.infer<typeof signUpSchema>;

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export type ValidateTokenFormData = z.infer<typeof validateTokenSchema>;

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export interface SignInFormProps {
  onSubmit?: (
    data: SignInFormData,
    resetForm?: () => void
  ) => void | Promise<void>;
  isLoading?: boolean;
}

export interface SignUpFormProps {
  onSubmit?: (
    data: SignUpFormData,
    resetForm?: () => void
  ) => void | Promise<void>;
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
