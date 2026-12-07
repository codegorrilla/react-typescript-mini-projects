import { CartProvider } from "./provider/CartProvider";
import Header from "./components/Header";
import ProductList from "./components/ProductList";

function App() {
  return (
    <CartProvider>
      <Header />
      <ProductList />
    </CartProvider>
  );
}

export default App;
