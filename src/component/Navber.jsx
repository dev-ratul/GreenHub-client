import React, { useEffect, useState, useContext } from "react";
import { NavLink, Link } from "react-router";
import { AuthContex } from "../Provider/AuthProvider";

const Navber = () => {
  const { user, logout } = useContext(AuthContex);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "synthwave" : "light");
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-gradient-to-r from-green-100 via-green-200 to-green-300 shadow-lg sticky top-0 z-50">
      <div className="navbar container mx-auto px-4 py-3 flex items-center justify-between text-green-900 font-semibold">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-green-800 hover:text-green-900 transition-all duration-200"
        >
          🌿 GreenHub
        </Link>

        {/* Menu */}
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

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="relative w-14 h-8 bg-white/30 dark:bg-black/30 backdrop-blur-md border border-green-400 rounded-full flex items-center transition-all duration-500 shadow-inner"
          >
            <span
              className={`absolute left-1 w-6 h-6 bg-yellow-400 dark:bg-gray-800 rounded-full flex items-center justify-center text-white text-sm transition-all duration-500 ${
                theme === "synthwave" ? "translate-x-6 rotate-[360deg]" : ""
              }`}
            >
              {theme === "synthwave" ? "🌙" : "☀️"}
            </span>
          </button>

          {/* User info & logout/login */}
          {user && user.photoURL ? (
            <div className="relative group">
              <img
                className="rounded-full w-9 cursor-pointer"
                src={user.photoURL}
                alt="User"
              />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {user.displayName}
              </div>
            </div>
          ) : null}

          <Link
            onClick={user ? handleLogout : undefined}
            to={user ? "/auth/login" : "/auth/login"}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md transition duration-300"
          >
            {user ? "Logout" : "Login"}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navber;
