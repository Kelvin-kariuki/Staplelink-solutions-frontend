import z from "zod";

export interface ProductDimensions {
  length: number;
  width: number;
  height: number;
}

export interface ProductReview {
  id: string;
  rating: number;
  comment: string;
  reviewer: string;
  verified: boolean;
  date: string;
  avatar?: string;
}

export interface Product {
  _id: string;
  id: string;
  name: string;
  images: string[];
  price: number;
  priceDiscount?: number;
  category: string;
  summary: string;
  description: string;
  ratingsAverage: number;
  reviews: number;
  reviewsData?: ProductReview[];
  stockQuantity: number;
  inStock: boolean;
  dimensions: ProductDimensions;
  warranty: string;
  specifications?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export type NewProduct = {
  name: string;
  images: File[];
  price: number;
  priceDiscount?: number;
  category: string;
  summary: string;
  description: string;
  ratingsAverage: number;
  reviews: number;
  stockQuantity: number;
  dimensions?: ProductDimensions;
  warranty?: string;
};

const fileValidation = z
  .instanceof(File)
  .refine((file) => file.size <= 5 * 1024 * 1024, {
    message: "File size must be less than 5MB",
  })
  .refine((file) => file.type.startsWith("image/"), {
    message: "File must be an image",
  });

export const newProductSchema = z
  .object({
    name: z
      .string()
      .min(1, "Product name is required")
      .max(100, "Product name must be less than 100 characters"),

    images: z
      .array(fileValidation)
      .min(1, "At least one image is required")
      .max(10, "Maximum 10 images allowed"),

    price: z.number().min(1, "Price must be greater than 0"),

    priceDiscount: z.number().min(0, "Discount cannot be negative").optional(),

    category: z.enum(
      [
        "Printers",
        "POS Systems",
        "CCTV Cameras",
        "ETR Machines",
        "Computer Accessories",
        "Monitors",
      ],
      {
        required_error: "Please select a category",
      }
    ),

    summary: z
      .string()
      .min(1, "Summary is required")
      .max(200, "Summary must be less than 200 characters"),

    description: z
      .string()
      .min(1, "Description is required")
      .max(1000, "Description must be less than 1000 characters"),

    ratingsAverage: z
      .number()
      .min(1, "Rating must be at least 1")
      .max(5, "Rating cannot exceed 5"),

    stockQuantity: z.number().min(1, "Stock quantity must be at least 1"),

    width: z.number().min(0, "Width cannot be negative").optional(),

    height: z.number().min(0, "Height cannot be negative").optional(),

    length: z.number().min(0, "Length cannot be negative").optional(),

    warranty: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.priceDiscount && data.priceDiscount >= data.price) {
        return false;
      }
      return true;
    },
    {
      message: "Discount price must be less than regular price",
      path: ["priceDiscount"],
    }
  );

export const updateProductSchema = newProductSchema.partial().extend({
  id: z.string().min(1, "Product ID is required"),
  images: z.array(z.union([z.string(), fileValidation])).optional(),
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

export interface Pagination {
  page: number; // current page number
  limit: number; // items per page
  totalPages: number; // total items matching query
  totalDocuments: number; // total pages
  count: number;
}

export interface ProductListResponse {
  status: "success" | "error";
  results: number;
  data: { documents: Product[] };
  pagination?: Pagination;
  message?: string;
}

export interface ProductError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
