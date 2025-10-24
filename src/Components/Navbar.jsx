import React, { useState } from "react";
import { FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-pink-500 shadow-md">
      <nav className="container h-[80px] mx-auto text-white px-6 py-4 flex items-center justify-between">
        <a href="#hero-section" className="text-2xl font-bold tracking-wide cursor-pointer hover:text-gray-300 transition">
          FEMORA
        </a>

        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li><Link to="/" className="hover:text-gray-300 transition">Home</Link></li>
          <li><a href="#products" className="hover:text-gray-300 transition">Products</a></li>
          <li><a href="#about" className="hover:text-gray-300 transition">About</a></li>
          <li><a href="#faqs" className="hover:text-gray-300 transition">FAQs</a></li>
          <li><a href="#contact" className="hover:text-gray-300 transition">Contact</a></li>
        </ul>

        <ul className="hidden md:flex gap-5 text-sm font-medium items-center">
          <li className="relative">
            <Link to="/cart" className="flex items-center gap-2 hover:text-gray-300 transition relative">
              <FaShoppingCart className="text-lg" />
              <span>Cart</span>
              <span className="absolute -top-2 -right-2 bg-white text-pink-600 text-xs font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </Link>
          </li>
          <li><a href="#profile" className="hover:text-gray-300 transition">Profile</a></li>
        </ul>

        <button
          className="block md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-pink-600 text-white px-6 py-4 space-y-4">
          <Link to="/" href="#hero-section" className="block hover:text-gray-300">Home</Link>
          <a href="#products" className="block hover:text-gray-300">Products</a>
          <a href="#about" className="block hover:text-gray-300">About</a>
          <a href="#faqs" className="block hover:text-gray-300">FAQs</a>
          <a href="#contact" className="block hover:text-gray-300">Contact</a>
          <hr className="border-gray-500" />

          <div className="flex items-center gap-2 relative">
            <FaShoppingCart className="text-lg" />
            <Link to="/cart" className="hover:text-gray-300">Cart</Link>
            <span className="absolute -top-2 -right-2 bg-white text-pink-600 text-xs font-bold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          </div>

          <a href="#profile" className="block hover:text-gray-300">Profile</a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
