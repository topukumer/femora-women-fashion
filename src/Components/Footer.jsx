import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 mt-16">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Femora</h2>
          <p className="text-gray-400 text-sm leading-6">
            Discover your style with Femora — where elegance meets confidence.
            Shop the latest trends in women’s fashion and accessories.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#shop" className="hover:text-pink-400 transition">
                Shop
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-pink-400 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-pink-400 transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-pink-400 transition">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-gray-800 hover:bg-pink-500 rounded-full transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-800 hover:bg-pink-500 rounded-full transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-800 hover:bg-pink-500 rounded-full transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-800 hover:bg-pink-500 rounded-full transition"
            >
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Femora. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
