import React from "react";
import { NavLink, Outlet } from "react-router"; // ✅ fixed router-dom import

const Featured = () => {
  return (
    <div className="p-10 bg-green-50">
      <header className="flex flex-col md:flex-row justify-center items-center gap-10 bg-green-400 p-5 rounded-2xl">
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
          to="/gardeninggtools-section"
          className={({ isActive }) =>
            isActive
              ? "text-white font-bold underline decoration-2 underline-offset-4 pb-1"
              : "text-white  underline-offset-2 pb-1"
          }
        >
          GardeningToolsSection
        </NavLink>
        <NavLink
          to="/Workshops-section"
          className={({ isActive }) =>
            isActive
              ? "text-white font-bold underline decoration-2 underline-offset-4 pb-1"
              : "text-white  underline-offset-2 pb-1"
          }
        >
          WorkshopsSection
        </NavLink>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Featured;
