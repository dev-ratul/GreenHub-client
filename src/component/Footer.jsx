import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-green-800 text-green-100 font-sans py-10 px-5">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between">
        {/* Contact Info */}
        <div className="w-full sm:w-1/3 mb-8 sm:mb-0">
          <h3 className="text-xl font-semibold border-b-2 border-green-400 pb-2 mb-4">
            Contact Info
          </h3>
          <p className="mb-2">Email: info@gardeninghub.com</p>
          <p className="mb-2">Phone: +880 1234 567890</p>
          <p>Address: 123 Green Street, Dhaka, Bangladesh</p>
        </div>

        {/* Terms */}
        <div className="w-full sm:w-1/3 mb-8 sm:mb-0">
          <h3 className="text-xl font-semibold border-b-2 border-green-400 pb-2 mb-4">
            Terms
          </h3>
          <ul>
            <li className="mb-2">
              <a href="#" className="hover:text-green-300 transition-colors duration-300">
                Privacy Policy
              </a>
            </li>
            <li className="mb-2">
              <a href="#" className="hover:text-green-300 transition-colors duration-300">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-300 transition-colors duration-300">
                Refund Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="w-full sm:w-1/3">
          <h3 className="text-xl font-semibold border-b-2 border-green-400 pb-2 mb-4">
            Follow Us
          </h3>
          <div className="flex space-x-6">
            <a href="#" aria-label="Facebook" className="hover:text-green-300 transition-colors duration-300">
              <svg
                className="w-6 h-6 fill-current"
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Facebook</title>
                <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.325v21.351C0 23.4.6 24 1.325 24h11.49v-9.294H9.691v-3.622h3.124V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.796.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.764v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.4 24 24 23.4 24 22.675V1.325C24 .6 23.4 0 22.675 0z" />
              </svg>
            </a>

            <a href="#" aria-label="Twitter" className="hover:text-green-300 transition-colors duration-300">
              <svg
                className="w-6 h-6 fill-current"
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Twitter</title>
                <path d="M23.954 4.569c-.885.39-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.724-.949.564-2.003.974-3.127 1.195-.897-.959-2.178-1.559-3.594-1.559-3.179 0-5.515 3.003-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.418-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.394 4.768 2.209 7.557 2.209 9.142 0 14.307-7.721 13.995-14.646.961-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>

            <a href="#" aria-label="Instagram" className="hover:text-green-300 transition-colors duration-300">
              <svg
                className="w-6 h-6 fill-current"
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>Instagram</title>
                <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5a3.75 3.75 0 003.75-3.75v-8.5A3.75 3.75 0 0016.25 4h-8.5zm8.25 2.5a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
            </a>

            <a href="#" aria-label="LinkedIn" className="hover:text-green-300 transition-colors duration-300">
              <svg
                className="w-6 h-6 fill-current"
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <title>LinkedIn</title>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.025-3.037-1.852-3.037-1.854 0-2.136 1.447-2.136 2.942v5.664h-3.554V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.6 0 4.268 2.37 4.268 5.455v6.288zM5.337 7.433a2.062 2.062 0 110-4.124 2.062 2.062 0 010 4.124zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723v20.554C0 23.229.792 24 1.771 24h20.451c.978 0 1.778-.771 1.778-1.723V1.723C24 .771 23.203 0 22.225 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-10 text-green-300 text-sm">
        © 2025 GardeningHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
