import React, { useEffect, useState, useContext } from "react";
import { NavLink, Link } from "react-router";
import { AuthContex } from "../Provider/AuthProvider";

const Navber = () => {
  const { user, logout } = useContext(AuthContex);
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "synthwave" : "light");
  };

  const handleLogout = () => {
    logout();
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-green-100 via-green-200 to-green-300 shadow-lg sticky top-0 z-50">
      <div className="navbar container mx-auto px-4 py-3 flex items-center justify-between text-green-900 font-semibold">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-green-800 hover:text-green-900 transition-all duration-200"
          onClick={() => setMenuOpen(false)}
        >
          🌿 GreenHub
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex">
          <ul className="flex gap-6 text-[16px]">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-green-800 pb-1 text-green-900 font-semibold"
                    : "hover:text-green-700 transition"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/exploreGardenars"
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-green-800 pb-1 text-green-900 font-semibold"
                    : "hover:text-green-700 transition"
                }
              >
                Explore Gardeners
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/browser-tips"
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-green-800 pb-1 text-green-900 font-semibold"
                    : "hover:text-green-700 transition"
                }
              >
                Browse Tips
              </NavLink>
            </li>
            {user && (
              <>
                <li>
                  <NavLink
                    to="/share-tip"
                    className={({ isActive }) =>
                      isActive
                        ? "border-b-2 border-green-800 pb-1 text-green-900 font-semibold"
                        : "hover:text-green-700 transition"
                    }
                  >
                    Share a Garden Tip
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-tips"
                    className={({ isActive }) =>
                      isActive
                        ? "border-b-2 border-green-800 pb-1 text-green-900 font-semibold"
                        : "hover:text-green-700 transition"
                    }
                  >
                    My Tips
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 rounded-md text-green-900 hover:bg-green-200"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Right side - Profile, Theme toggle, Login/Logout */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle (desktop only) */}
          <button
            onClick={toggleTheme}
            className="hidden lg:flex relative w-14 h-8 bg-white/30 dark:bg-black/30 backdrop-blur-md border border-green-400 rounded-full items-center transition-all duration-500 shadow-inner"
          >
            <span
              className={`absolute left-1 w-6 h-6 bg-yellow-400 dark:bg-gray-800 rounded-full flex items-center justify-center text-white text-sm transition-all duration-500 ${
                theme === "synthwave" ? "translate-x-6 rotate-[360deg]" : ""
              }`}
            >
              {theme === "synthwave" ? "🌙" : "☀️"}
            </span>
          </button>

          {/* User profile image (all screen sizes) */}
          {user && user.photoURL && (
            <div className="relative group">
              <img
                className="rounded-full w-9 h-9 object-cover cursor-pointer"
                src={user.photoURL}
                alt="User"
              />
              <div className="absolute left-0 top-12 px-2 py-1 bg-white text-xs rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                {user.displayName}
              </div>
            </div>
          )}

          {/* Login/Logout (desktop only) */}
          <Link
            onClick={user ? handleLogout : undefined}
            to="/auth/login"
            className="hidden lg:block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md transition duration-300"
          >
            {user ? "Logout" : "Login"}
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="lg:hidden bg-green-100 border-t border-green-300">
          <ul className="flex flex-col gap-3 p-4 text-green-900 font-semibold">
            <li>
              <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-green-800 pb-1"
                    : "hover:text-green-700 transition"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/exploreGardenars"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-green-800 pb-1"
                    : "hover:text-green-700 transition"
                }
              >
                Explore Gardeners
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/browser-tips"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-green-800 pb-1"
                    : "hover:text-green-700 transition"
                }
              >
                Browse Tips
              </NavLink>
            </li>
            {user && (
              <>
                <li>
                  <NavLink
                    to="/share-tip"
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      isActive
                        ? "border-b-2 border-green-800 pb-1"
                        : "hover:text-green-700 transition"
                    }
                  >
                    Share a Garden Tip
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-tips"
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      isActive
                        ? "border-b-2 border-green-800 pb-1"
                        : "hover:text-green-700 transition"
                    }
                  >
                    My Tips
                  </NavLink>
                </li>
              </>
            )}
            <li>
              <button
                onClick={() => {
                  toggleTheme();
                  setMenuOpen(false);
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md transition duration-300"
              >
                Toggle Theme {theme === "synthwave" ? "🌙" : "☀️"}
              </button>
            </li>
            <li>
              <Link
                onClick={() => {
                  if (user) {
                    handleLogout();
                  }
                  setMenuOpen(false);
                }}
                to="/auth/login"
                className="w-full block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md transition duration-300 text-center"
              >
                {user ? "Logout" : "Login"}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navber;
