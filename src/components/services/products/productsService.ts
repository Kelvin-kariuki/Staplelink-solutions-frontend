import type { AxiosResponse } from "axios";
import api from "../api/api";
import type {
  NewProductFormData,
  ProductListResponse,
  ProductResponse,
  UpdateProductFormData,
} from "@/components/pages/Products/types";

const productsService = {
  // Fetch all products with optional query params (pagination, filters, etc.)
  getAll: async (params?: {
    page?: number;
    limit?: number;
    searchTerm?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  }): Promise<AxiosResponse<ProductListResponse>> =>
    api.get("/products", { params }),

  // Get product by ID
  getById: async (id: string): Promise<AxiosResponse<ProductResponse>> =>
    api.get(`/products/${id}`),

  // Create new product
  create: async (
    product: NewProductFormData
  ): Promise<AxiosResponse<ProductResponse>> => api.post("/products", product),

  // Update existing product
  update: async (
    id: string,
    product: UpdateProductFormData
  ): Promise<AxiosResponse<ProductResponse>> =>
    api.patch(`/products/${id}`, product),

  // Delete product
  delete: async (
    id: string
  ): Promise<AxiosResponse<{ success: boolean; message: string }>> =>
    api.delete(`/products/${id}`),
};

export default productsService;
