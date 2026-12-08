type NavbarProps = {
  cartCount: number;
};

function Navbar({ cartCount }: NavbarProps) {
  return (
    <nav className="flex flex-wrap items-center justify-between bg-white px-6 py-5 shadow-md md:px-12">
      <h2 className="text-2xl font-bold text-blue-600">ShopIQ</h2>

      <div className="flex items-center gap-5 text-gray-700 font-medium">
        <a href="#" className="hover:text-blue-600 transition">
          Home
        </a>

        <a href="#products" className="hover:text-blue-600 transition">
          Products
        </a>

        <a href="#products" className="hover:text-blue-600 transition">
          Shop
        </a>
      </div>

      <div className="font-bold text-gray-800">🛒 Cart ({cartCount})</div>
    </nav>
  );
}

export default Navbar;