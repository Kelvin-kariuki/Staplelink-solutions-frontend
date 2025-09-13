import { type AxiosResponse } from "axios";
import api from "../api/api";

const cartService = {
  getCart: async (): Promise<AxiosResponse<any>> => api.get("/cart/"),

  addToCart: async (
    productId: string,
    quantity: number = 1
  ): Promise<AxiosResponse<any>> =>
    api.post("/cart/add", { productId, quantity }),

  updateCartItem: async (
    itemId: string,
    quantity: number
  ): Promise<AxiosResponse<any>> =>
    api.patch(`/cart/items/${itemId}`, { quantity }),

  removeFromCart: async (itemId: string): Promise<AxiosResponse<any>> =>
    api.delete(`/cart/items/${itemId}`),

  clearCart: async (): Promise<AxiosResponse<any>> => api.delete("/cart/"),

  syncCart: async (items: Array<{ productId: string; quantity: number }>) =>
    api.post("/cart/sync", { items }),
};

export default cartService;
