import React from "react";
import { Link } from "react-router";

const Navber = () => {
  return (
    <header className="bg-gradient-to-r from-green-100 via-green-200 to-green-300 shadow-lg sticky top-0 z-50">
      <div className="navbar container mx-auto px-4 py-3 flex items-center justify-between text-green-900 font-semibold">

        {/* Start - Logo */}
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-extrabold tracking-wide text-green-800 hover:text-green-900 transition-all duration-200">
            🌿 GreenHub
          </Link>
        </div>

        {/* Center - Menu for lg */}
        <nav className="hidden lg:flex">
          <ul className="flex gap-6 text-[16px]">
            <li>
              <Link to="/" className="hover:text-green-700 hover:underline underline-offset-4">Home</Link>
            </li>
            <li>
              <Link to="/gardeners" className="hover:text-green-700 hover:underline underline-offset-4">Explore Gardeners</Link>
            </li>
            <li>
              <Link to="/tips" className="hover:text-green-700 hover:underline underline-offset-4">Browse Tips</Link>
            </li>
            <li>
              <Link to="/share-tip" className="hover:text-green-700 hover:underline underline-offset-4">Share a Garden Tip</Link>
            </li>
            <li>
              <Link to="/my-tips" className="hover:text-green-700 hover:underline underline-offset-4">My Tips</Link>
            </li>
          </ul>
        </nav>

        {/* End - Login Button */}
        <div>
          <Link
            to="/login"
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md transition duration-300"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg
              className="h-6 w-6 text-green-800"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu dropdown-content mt-3 z-[1] p-3 shadow bg-green-100 rounded-box w-52"
          >
            <li><Link to="/">Home</Link></li>
            <li><Link to="/gardeners">Explore Gardeners</Link></li>
            <li><Link to="/tips">Browse Tips</Link></li>
            <li><Link to="/share-tip">Share a Garden Tip</Link></li>
            <li><Link to="/my-tips">My Tips</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navber;
