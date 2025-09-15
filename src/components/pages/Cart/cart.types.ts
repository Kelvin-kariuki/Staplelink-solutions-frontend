export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
  description?: string;
  rating?: number;
  reviews?: number;
}

export interface CartProduct {
  id: string;
  name: string;
  images?: string[];
  price: number;
  priceDiscount?: number;
  inStock: boolean;
  stockQuantity: number;
}

export type CartItem = {
  _id: string;
  product: CartProduct;
  price: number;
  quantity: number;
  priceDiscount?: number;
};

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  subTotal: number;
  totalItems: number;
  createdAt: string;
  updatedAt: string;
}

export interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  total: number;
  onCheckoutComplete: () => void;
}
