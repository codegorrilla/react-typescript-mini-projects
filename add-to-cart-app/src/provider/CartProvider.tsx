import { useState } from "react";
import type { CartItem, CartProviderProps, Product } from "../types/cart";
import { CartContext } from "../context/CartContext";

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);

  // update product in the cart, for duplicate product addition, incrementing the product quantity
  const addToCart = (product: Product) => {
    setItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) => {
          return item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item;
        });
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // modifying the item quantity in the cart
  const updateQuantity = (productId: number, quantity: number) => {
    setItems((prevItems) => {
      if (quantity <= 0) {
        return prevItems.filter((item) => item.id !== productId);
      }
      return prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      );
    });
  };

  // on clicking 'Add to Cart' CTA for each individual products, the cart fetches the item quantity
  const getItemQuantity = (productId: number) => {
    return items.find((item) => item.id === productId)?.quantity ?? 0;
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        addToCart,
        updateQuantity,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
