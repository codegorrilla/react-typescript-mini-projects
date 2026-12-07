import type { Product } from "../types/cart";
import ProductCard from "./ProductCard";

const SAMPLE_PRODUCT: Product[] = [
  { id: 1, name: "Wireless Mouse", price: 25 },
  { id: 2, name: "Mechanical Keyboard", price: 75 },
  { id: 3, name: "USB-C Hub", price: 40 },
];

export default function ProductList() {
  return (
    <main style={{ padding: "20px" }}>
      <h2>Products</h2>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {SAMPLE_PRODUCT.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
