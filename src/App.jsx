import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import OurProducts from "./Components/OurProducts";
import Footer from "./Components/Footer";
import AllProducts from "./Components/AllProducts";
import About from "./Components/About";
import FAQ from "./Components/FAQ";
import Contact from "./Components/Contact";
import Cart from "./Components/Cart";

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("cartItems");
    if (saved) setCartItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const totalQuantity = cartItems.reduce((s, item) => s + (item.quantity || 0), 0);

  return (
    <Router>
      <Navbar cartCount={totalQuantity} />

      <main className="pt-[80px]">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <OurProducts onAddToCart={handleAddToCart} />
                <About />
                <AllProducts onAddToCart={handleAddToCart} />
                <FAQ />
                <Contact />
                <Footer />
              </>
            }
          />
          <Route
            path="/cart"
            element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}
          />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
