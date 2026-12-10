type NavbarProps = {
  cartCount: number;
  userName: string | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onProfileClick: () => void;
};

function Navbar({
  cartCount,
  userName,
  onLoginClick,
  onLogout,
  onProfileClick,
}: NavbarProps) {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-md md:px-12">
      <h2 className="text-2xl font-bold text-blue-600">ShopIQ</h2>

      <div className="flex flex-wrap items-center gap-5 font-medium text-gray-700">
        <a href="#" className="hover:text-blue-600">
          Home
        </a>
        <a href="#products" className="hover:text-blue-600">
          Products
        </a>
        <a href="#products" className="hover:text-blue-600">
          Shop
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="font-bold text-gray-800">🛒 Cart ({cartCount})</div>

        {userName ? (
          <>
            <span className="font-medium text-gray-700">Hi, {userName}</span>

            <button
              onClick={onProfileClick}
              className="rounded-lg bg-blue-100 px-4 py-2 text-blue-700"
            >
              My Account
            </button>

            <button
              onClick={onLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-white"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={onLoginClick}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
