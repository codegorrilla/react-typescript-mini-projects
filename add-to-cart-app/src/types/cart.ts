import { type ReactNode } from "react";

export type Product = {
  id: number;
  name: string;
  price: number;
};

export type CartItem = Product & { quantity: number };

export type CartContextType = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  getItemQuantity: (productId: number) => number;
};

export type CartProviderProps = {
  children: ReactNode;
};
