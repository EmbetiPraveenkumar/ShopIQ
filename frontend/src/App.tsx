import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductDetails from "./components/ProductDetails";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import { products } from "./data/products";
import type { Product } from "./types/Product";
import type { User } from "./types/User";
import "./App.css";

function App() {
  const [showProfile, setShowProfile] = useState(false);

  const [cart, setCart] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [authPage, setAuthPage] = useState<"login" | "register" | null>(null);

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

  const handleSaveName = (name: string) => {
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      name: name,
    };

    setCurrentUser(updatedUser);

    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.email.toLowerCase() === updatedUser.email.toLowerCase()
          ? updatedUser
          : user,
      ),
    );
  };

  const handleRegister = (name: string, email: string, password: string) => {
    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );

    if (existingUser) {
      return false;
    }

    const newUser: User = { name, email, password };

    setUsers((previousUsers) => [...previousUsers, newUser]);
    setCurrentUser(newUser);
    setAuthPage(null);

    return true;
  };

  const handleLogin = (email: string, password: string) => {
    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password,
    );

    if (!foundUser) {
      return false;
    }

    setCurrentUser(foundUser);
    setAuthPage(null);

    return true;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthPage(null);
    setShowProfile(false);
  };

  const categories = [
    "All",
    ...Array.from(new Set(products.map((product) => product.category))),
  ];

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOption === "price-low") {
        return a.price - b.price;
      }

      if (sortOption === "price-high") {
        return b.price - a.price;
      }

      if (sortOption === "name-az") {
        return a.name.localeCompare(b.name);
      }

      return 0;
    });

  return (
    <div>
      <Navbar
        cartCount={cart.length}
        userName={currentUser?.name ?? null}
        onLoginClick={() => {
          setShowProfile(false);
          setAuthPage("login");
        }}
        onLogout={handleLogout}
        onProfileClick={() => {
          if (currentUser) {
            setShowProfile(true);
            setAuthPage(null);
          }
        }}
      />

      {authPage === "login" ? (
        <Login
          onLogin={handleLogin}
          onRegisterClick={() => setAuthPage("register")}
        />
      ) : authPage === "register" ? (
        <Register
          onRegister={handleRegister}
          onLoginClick={() => setAuthPage("login")}
        />
      ) : showProfile && currentUser ? (
        <Profile
          user={currentUser}
          onSaveName={handleSaveName}
          onBack={() => setShowProfile(false)}
        />
      ) : (
        <>
          <section className="bg-blue-100 px-6 py-20 text-center md:py-28">
            <h1 className="mb-5 text-4xl font-bold text-gray-900 md:text-5xl">
              Welcome to ShopIQ
            </h1>

            <p className="mb-8 text-lg text-gray-700 md:text-xl">
              Discover amazing products at the best prices. Smart Shopping
              Starts Here!
            </p>

            <a
              href="#products"
              className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
            >
              Explore Products
            </a>
          </section>

          <section className="products-section" id="products">
            <h2>Our Products</h2>

            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 md:flex-1"
              />

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All Categories" : category}
                  </option>
                ))}
              </select>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="default">Sort By</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-az">Name: A to Z</option>
              </select>
            </div>

            <div className="product-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onViewDetails={setSelectedProduct}
                  />
                ))
              ) : (
                <p className="col-span-full py-10 text-center text-lg text-gray-500">
                  No products found. Try another search!
                </p>
              )}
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
                    {item.name} - ₹{item.price.toLocaleString("en-IN")}
                  </span>

                  <button onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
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

          {selectedProduct && (
            <ProductDetails
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={addToCart}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
