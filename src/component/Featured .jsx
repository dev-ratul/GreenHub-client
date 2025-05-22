import React from "react";
import { NavLink, Outlet } from "react-router"; // ✅ fixed router-dom import

const Featured = () => {
  return (
    <div className="p-10 bg-green-50">
      <header className="flex justify-center gap-10 bg-green-400 p-5 rounded-2xl">
        <NavLink
          to=""
          end
          className={({ isActive }) =>
            isActive
              ? "text-white font-bold underline decoration-2 underline-offset-4 pb-1"
              : "text-white  underline-offset-2 pb-1"
          }
        >
          Featured Gardeners
        </NavLink>
        <NavLink
          to="/topTandingTips"
          className={({ isActive }) =>
            isActive
              ? "text-white font-bold underline decoration-2 underline-offset-4 pb-1"
              : "text-white  underline-offset-2 pb-1"
          }
        >
          Top Trending Tips
        </NavLink>
        <NavLink
          to=""
          className={({ isActive }) =>
            isActive
              ? "text-white font-bold underline decoration-2 underline-offset-4 pb-1"
              : "text-white  underline-offset-2 pb-1"
          }
        >
          Top Trending Tips
        </NavLink>
        <NavLink
          to=""
          className={({ isActive }) =>
            isActive
              ? "text-white font-bold underline decoration-2 underline-offset-4 pb-1"
              : "text-white  underline-offset-2 pb-1"
          }
        >
          Top Trending Tips
        </NavLink>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Featured;
