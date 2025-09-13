import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  NewProductFormData,
  Product,
  ProductListResponse,
  UpdateProductFormData,
} from "@/components/pages/Products/types";
import productsService from "@/components/services/products/productsService";

interface PaginationState {
  page: number;
  limit: number;
  totalPages: number;
  totalDocuments: number;
  count: number;
}

interface ProductsState {
  products: Product[];
  selectedProduct: Product | null;
  pagination: PaginationState;
  filters: {
    searchTerm?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  selectedProduct: null,
  pagination: {
    page: 1,
    limit: 10,
    totalPages: 0,
    totalDocuments: 0,
    count: 0,
  },
  filters: {},
  isLoading: false,
  error: null,
};

//Thunks.
// Fetch all products (with filters/pagination).
export const fetchProducts = createAsyncThunk<
  ProductListResponse,
  Partial<ProductsState["filters"] & { page?: number; limit?: number }>,
  { rejectValue: string }
>("products/fetchAll", async (params, { rejectWithValue }) => {
  try {
    // make request
    const res = await productsService.getAll(params);
    return res.data as ProductListResponse;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

// Fetch single product
export const fetchProductById = createAsyncThunk<
  Product,
  string,
  { rejectValue: string }
>("products/fetchById", async (id, { rejectWithValue }) => {
  try {
    const res = await productsService.getById(id);
    return res.data.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

// Create new product.
export const createProduct = createAsyncThunk<
  Product,
  NewProductFormData,
  { rejectValue: string }
>("products/create", async (product, { rejectWithValue }) => {
  try {
    const res = await productsService.create(product);
    return res.data.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

// Update product.
export const updateProduct = createAsyncThunk<
  Product,
  { id: string; product: UpdateProductFormData },
  { rejectValue: string }
>("products/update", async ({ id, product }, { rejectWithValue }) => {
  try {
    const res = await productsService.update(id, product);
    return res.data.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

// Delete product
export const deleteProduct = createAsyncThunk<
  { id: string },
  string,
  { rejectValue: string }
>("products/delete", async (id, { rejectWithValue }) => {
  try {
    await productsService.delete(id);
    return { id };
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message ?? err.message);
  }
});

//Slice.
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<ProductsState["filters"]>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearSelectedProduct(state) {
      state.selectedProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchProducts.fulfilled, (s, a) => {
        s.isLoading = false;
        s.products = a.payload.data.documents;

        // ✅ Check if pagination exists before assigning
        if (a.payload.pagination) {
          s.pagination = {
            page: a.payload.pagination.page,
            limit: a.payload.pagination.limit,
            totalPages: a.payload.pagination.totalPages,
            totalDocuments: a.payload.pagination.totalDocuments,
            count: a.payload.pagination.count,
          };
        }
      })

      .addCase(fetchProducts.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch products";
      })

      // fetchProductById
      .addCase(fetchProductById.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(fetchProductById.fulfilled, (s, a) => {
        s.isLoading = false;
        s.selectedProduct = a.payload;
      })
      .addCase(fetchProductById.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to fetch product";
      })

      // createProduct
      .addCase(createProduct.pending, (s) => {
        s.isLoading = true;
        s.error = null;
      })
      .addCase(createProduct.fulfilled, (s, a) => {
        s.isLoading = false;
        s.products.push(a.payload);
      })
      .addCase(createProduct.rejected, (s, a) => {
        s.isLoading = false;
        s.error = a.payload ?? "Failed to create product";
      })

      // updateProduct
      .addCase(updateProduct.fulfilled, (s, a) => {
        const idx = s.products.findIndex((p) => p.id === a.payload.id);
        if (idx !== -1) s.products[idx] = a.payload;
        if (s.selectedProduct?.id === a.payload.id) {
          s.selectedProduct = a.payload;
        }
      })

      // deleteProduct
      .addCase(deleteProduct.fulfilled, (s, a) => {
        s.products = s.products.filter((p) => p.id !== a.payload.id);
        if (s.selectedProduct?.id === a.payload.id) {
          s.selectedProduct = null;
        }
      });
  },
});

export const { setFilters, clearSelectedProduct } = productsSlice.actions;
export default productsSlice.reducer;
export type { ProductsState };
