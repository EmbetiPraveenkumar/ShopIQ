import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import type { Product } from "./types/Product";
import "./App.css";

function App() {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart((previousCart) => [...previousCart, product]);
  };

  const removeFromCart = (productId: number) => {
    setCart((previousCart) => {
      const index = previousCart.findIndex((item) => item.id === productId);

      if (index === -1) return previousCart;

      return previousCart.filter((_, i) => i !== index);
    });
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />

      <section className="hero">
        <h1>Welcome to ShopIQ</h1>
        <p>Smart Shopping Starts Here</p>
      </section>

      <section className="products-section" id="products">
        <h2>Our Products</h2>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <section className="cart-section">
        <h2>Shopping Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item, index) => (
            <div className="cart-item" key={`${item.id}-${index}`}>
              <span>
                {item.name} - ₹{item.price}
              </span>

              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))
        )}

        <h3>
          Total: ₹
          {cart
            .reduce((total, item) => total + item.price, 0)
            .toLocaleString("en-IN")}
        </h3>
      </section>
    </div>
  );
}

export default App;
