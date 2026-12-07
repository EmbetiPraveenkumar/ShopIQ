type NavbarProps = {
  cartCount: number;
};

function Navbar({ cartCount }: NavbarProps) {
  return (
    <nav className="navbar">
      <h2>ShopIQ</h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#products">Products</a>
        <a href="#products">Shop</a>
      </div>

      <div className="cart">🛒 Cart ({cartCount})</div>
    </nav>
  );
}

export default Navbar;
