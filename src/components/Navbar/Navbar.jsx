import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { UserContext } from "../../UserContext/UserContext";
import { CartContext } from "../../Context/CartContext";

export default function Navbar() {
  const { userLogin, setUserLogin } = useContext(UserContext);
  const { cartItemsNum } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) setUserLogin(token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    setUserLogin(null);
    setMenuOpen(false);
    navigate("/login");
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Brands", path: "/brands" },
    { name: "Categories", path: "/categories" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center font-bold text-lg">
            K
          </div>
          <span className="text-lg font-semibold tracking-tight">Kajo</span>
        </Link>

        {/* Desktop Links */}
        {userLogin && (
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navItems.map(item => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-black border-b-2 border-black pb-1 transition-all"
                      : "text-gray-600 hover:text-black hover:border-b-2 hover:border-gray-800 pb-1 transition-all"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          {!userLogin ? (
            <>
              <Link className="text-gray-700 hover:text-black transition" to="/login">
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/cart" className="relative group">
                <i className="fa-solid fa-bag-shopping text-2xl transition-transform group-hover:scale-110"></i>
                {cartItemsNum > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
                    {cartItemsNum}
                  </span>
                )}
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-red-500 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Icons */}
        {userLogin && (
          <div className="flex items-center gap-4 md:hidden">
            <Link to="/cart" className="relative group">
              <i className="fa-solid fa-bag-shopping text-2xl transition-transform group-hover:scale-110"></i>
              {cartItemsNum > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
                  {cartItemsNum}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
            >
              ☰
            </button>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-5 py-6 space-y-4 shadow-lg animate-slideDown">
          {navItems.map(item => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 hover:text-black font-medium transition"
            >
              {item.name}
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="text-red-500 pt-4 border-t w-full text-left font-medium"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
