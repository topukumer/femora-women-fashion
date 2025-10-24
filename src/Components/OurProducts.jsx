import React, { useState } from "react";
import img1 from "../assets/img-1.jpg";
import img2 from "../assets/img-2.jpg";
import img3 from "../assets/img-3.jpg";

const OurProducts = ({ onAddToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { id: 1, name: "Elegant Luxury Bag", price: "$59.99", image: img1, description: "High-quality leather bag with elegant design." },
    { id: 2, name: "Stylish Luxury Bags", price: "$39.99", image: img2, description: "Trendy and durable bag for everyday use." },
    { id: 3, name: "Classic Handbag", price: "$49.99", image: img3, description: "Classic style handbag with spacious interior." },
  ];

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Our Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((item) => (
            <div key={item.id} className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition duration-300">
              <div className="relative group">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-3">
                  <button
                    onClick={() => setSelectedProduct(item)}
                    className="bg-white text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-pink-500 hover:text-white transition"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onAddToCart(item)}
                    className="bg-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-pink-600 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                <p className="text-pink-600 font-bold mt-1">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-lg"
            >
              ×
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold mb-2">{selectedProduct.name}</h2>
            <p className="text-pink-600 font-bold mb-2">{selectedProduct.price}</p>
            <p className="text-gray-700">{selectedProduct.description}</p>
            <button
              onClick={() => { onAddToCart(selectedProduct); setSelectedProduct(null); }}
              className="mt-4 w-full bg-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-pink-600 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurProducts;
