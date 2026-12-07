import { useCart } from "../hooks/useCart";
import type { Product } from "../types/cart";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product.id);

  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        width: "220px",
      }}
    >
      <h3>{product.name}</h3>
      <p>${product.price.toFixed(2)}</p>

      {quantity === 0 ? (
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button onClick={() => updateQuantity(product.id, quantity - 1)}>
            -
          </button>
          <span>{quantity}</span>
          <button onClick={() => updateQuantity(product.id, quantity + 1)}>
            +
          </button>
        </div>
      )}
    </article>
  );
}
