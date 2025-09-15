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
  async getById(id: string) {
    const response = await api.get(`/products/${id}`);
    return {
      data: response.data.data.data,
    };
  },

  // Create new product
  create: async (
    product: NewProductFormData
  ): Promise<AxiosResponse<ProductResponse>> => {
    const formData = new FormData();

    // Add all text fields to FormData
    formData.append("name", product.name);
    formData.append("category", product.category);
    formData.append("summary", product.summary);
    formData.append("description", product.description);
    formData.append("price", product.price.toString());
    formData.append("ratingsAverage", product.ratingsAverage.toString());
    formData.append("stockQuantity", product.stockQuantity.toString());

    // Add optional fields if they exist
    if (product.priceDiscount !== undefined) {
      formData.append("priceDiscount", product.priceDiscount.toString());
    }
    if (product.warranty) {
      formData.append("warranty", product.warranty);
    }

    // Add dimensions if they exist
    if (product.width && product.width > 0) {
      formData.append("dimensions[width]", product.width.toString());
    }
    if (product.height && product.height > 0) {
      formData.append("dimensions[height]", product.height.toString());
    }
    if (product.length && product.length > 0) {
      formData.append("dimensions[length]", product.length.toString());
    }

    // Add image files
    if (product.images && product.images.length > 0) {
      product.images.forEach((file) => {
        if (file instanceof File) {
          formData.append("images", file);
        }
      });
    }

    return api.post("/products", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Update existing product.
  update: async (
    id: string,
    product: UpdateProductFormData
  ): Promise<AxiosResponse<ProductResponse>> => {
    const formData = new FormData();

    // Add all fields that are provided.
    if (product.name) formData.append("name", product.name);
    if (product.category) formData.append("category", product.category);
    if (product.summary) formData.append("summary", product.summary);
    if (product.description)
      formData.append("description", product.description);
    if (product.price !== undefined)
      formData.append("price", product.price.toString());
    if (product.priceDiscount !== undefined)
      formData.append("priceDiscount", product.priceDiscount.toString());
    if (product.ratingsAverage !== undefined)
      formData.append("ratingsAverage", product.ratingsAverage.toString());
    if (product.stockQuantity !== undefined)
      formData.append("stockQuantity", product.stockQuantity.toString());
    if (product.warranty) formData.append("warranty", product.warranty);

    // Add dimensions if they exist.
    if (product.width !== undefined && product.width > 0) {
      formData.append("dimensions[width]", product.width.toString());
    }
    if (product.height !== undefined && product.height > 0) {
      formData.append("dimensions[height]", product.height.toString());
    }
    if (product.length !== undefined && product.length > 0) {
      formData.append("dimensions[length]", product.length.toString());
    }

    // Add new image files if any.
    if (product.images && product.images.length > 0) {
         product.images.forEach((img) => {
    if (img instanceof File) {
      formData.append("images", img); // new uploads
    } else {
      formData.append("existingImages", img); // keep existing
    }
  });
    }

    // Check if we have any data to send.
    const hasFormData = Array.from(formData.keys()).length > 0;

    if (!hasFormData) {
      throw new Error("No data to update");
    }

    return api.put(`/products/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Delete product
  delete: async (
    id: string
  ): Promise<AxiosResponse<{ success: boolean; message: string }>> =>
    api.delete(`/products/${id}`),
};

export default productsService;
