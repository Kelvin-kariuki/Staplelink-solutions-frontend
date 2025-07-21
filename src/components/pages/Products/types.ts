import z from "zod";

export interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  inStock: boolean;
  subject: string;
  description: string;
  rating: number;
  reviews: number;
  stock: number;
}

export const newProductSchema = z.object({
  name: z
    .string()
    .min(1, "Product name is required")
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name must be less than 100 characters")
    .trim(),
  category: z
    .string()
    .min(1, "Category is required")
    .min(2, "Category must be at least 2 characters")
    .max(50, "Category must be less than 50 characters")
    .trim(),
  subject: z
    .string()
    .min(1, "Subject is required")
    .min(2, "Subject must be at least 2 characters")
    .max(100, "Subject must be less than 100 characters")
    .trim(),
  price: z
    .number()
    .min(0.01, "Price must be greater than 0")
    .max(999999.99, "Price must be less than 1,000,000")
    .multipleOf(0.01, "Price must have at most 2 decimal places"),
  rating: z
    .number()
    .min(1, "Rating must be at least 1")
    .max(5, "Rating must be at most 5"),
    // .default(1),
  description: z
    .string()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters")
    .trim(),
  images: z
    .array(z.string().url("Invalid image URL"))
    .min(1, "At least one image is required")
    .max(10, "Maximum 10 images allowed"),
  stock: z
    .number()
    .int("Stock must be a whole number")
    .min(1, "Stock cannot be negative")
    .max(99999, "Stock must be less than 100,000")
});

export const updateProductSchema = newProductSchema.partial().extend({
  id: z.string().min(1, "Product ID is required"),
});

export const productFilterSchema = z.object({
  searchTerm: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  inStock: z.boolean().optional(),
  sortBy: z
    .enum(["name", "price", "rating", "reviews", "created_at"])
    .default("name"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export type NewProductFormData = z.infer<typeof newProductSchema>;

export type UpdateProductFormData = z.infer<typeof updateProductSchema>;

export type ProductFilterData = z.infer<typeof productFilterSchema>;

export interface NewProductFormProps {
  onSubmit?: (data: NewProductFormData) => Promise<void>;
  isLoading?: boolean;
  title?: string;
}

// API response types
export interface ProductResponse {
  success: boolean;
  data: Product;
  message?: string;
}

export interface ProductListResponse {
  success: boolean;
  data: Product[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
}

export interface ProductError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
