import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-r from-teal-700 via-green-700 to-emerald-900 text-white pt-16 pb-10 px-6 overflow-hidden">
      {/* Wave SVG */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20"
        >
          <path
            d="M0 80C80 40 320 40 480 40C640 40 880 40 1120 40C1280 40 1360 0 1440 0V80H0Z"
            fill="#064e3b"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Contact */}
        <div>
          <h3 className="text-2xl font-extrabold mb-4 tracking-wide drop-shadow-md">
            Contact Us
          </h3>
          <p className="text-green-300">📧 gardeners@greenlife.com</p>
          <p className="text-green-300">📞 +880 1234-567890</p>
          <p className="mt-3 text-green-400 italic max-w-xs">
            Have any gardening questions? We're here to help!
          </p>
        </div>

        {/* Terms */}
        <div>
          <h3 className="text-2xl font-extrabold mb-4 tracking-wide drop-shadow-md">
            Terms
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                href="/terms"
                className="hover:text-green-400 transition duration-300"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/terms"
                className="hover:text-green-400 transition duration-300"
              >
                Terms of Service
              </a>
            </li>
            <li>
              {/* Dead Button */}
              <button
                onClick={() => (window.location.href = "/non-existent-page")}
                className="mt-2 text-red-400 hover:text-red-600 transition duration-300 font-semibold rounded px-3 py-1 border border-red-400 hover:border-red-600 animate-pulse"
                aria-label="Try your luck"
              >
                Warning! Click if you dare... 🕷️
              </button>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-2xl font-extrabold mb-4 tracking-wide drop-shadow-md">
            Follow Us
          </h3>
          <div className="flex gap-6 text-3xl text-green-300">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-green-500 transition duration-300"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-green-500 transition duration-300"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-green-500 transition duration-300"
            >
              <FaInstagram />
            </a>
          </div>
          <p className="mt-6 text-green-400 italic max-w-xs">
            “Gardening is the purest of human pleasures.” — Francis Bacon
          </p>
        </div>
      </div>

      {/* Copyright */}
      <p className="text-center text-green-500 mt-12 text-sm select-none">
        &copy; {new Date().getFullYear()} Gardeners Project | All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
