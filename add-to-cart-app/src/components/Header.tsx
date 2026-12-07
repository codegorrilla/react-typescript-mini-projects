import { useCart } from "../hooks/useCart";

export default function Header() {
  const { totalItems, totalPrice } = useCart();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 20px",
        borderBottom: "1px solid #ccc",
      }}
    >
      <h1>My Store</h1>
      <div>
        <strong>Cart Items: {totalItems}</strong>
        <br />
        <strong>Total Price: {totalPrice}</strong>
      </div>
    </header>
  );
}
