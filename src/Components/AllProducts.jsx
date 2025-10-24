import React, { useState } from "react";
import img1 from "../assets/img-1.jpg";
import img2 from "../assets/img-2.jpg";
import img3 from "../assets/img-3.jpg";
import img4 from "../assets/img-4.jpg";
import img5 from "../assets/img-5.jpg";
import img6 from "../assets/img-6.jpg";
import img7 from "../assets/img-7.jpg";
import img8 from "../assets/img-8.jpg";
import img9 from "../assets/img-9.jpg";
import img10 from "../assets/img-10.jpg";

const AllProducts = ({ onAddToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { id: 1, name: "Elegant Luxury Bag", price: "$59.99", image: img1, description: "High-quality leather bag with elegant design." },
    { id: 2, name: "Stylish Luxury Bags", price: "$39.99", image: img2, description: "Trendy and durable bag for everyday use." },
    { id: 3, name: "Classic Handbag", price: "$49.99", image: img3, description: "Classic style handbag with spacious interior." },
    { id: 4, name: "Vintage Leather Tote", price: "$64.99", image: img4, description: "Stylish tote for daily and travel use." },
    { id: 5, name: "Modern Shoulder Bag", price: "$54.99", image: img5, description: "Comfortable shoulder bag for all occasions." },
    { id: 6, name: "Compact Travel Purse", price: "$34.99", image: img6, description: "Small but spacious travel purse." },
    { id: 7, name: "Chic Crossbody Bag", price: "$44.99", image: img7, description: "Crossbody bag with modern chic style." },
    { id: 8, name: "Luxury Evening Clutch", price: "$69.99", image: img8, description: "Perfect clutch for evening events." },
    { id: 9, name: "Casual Canvas Bag", price: "$29.99", image: img9, description: "Durable casual canvas bag." },
    { id: 10, name: "Premium Designer Tote", price: "$79.99", image: img10, description: "High-end designer tote for fashion lovers." },
  ];

  return (
    <section id="all-products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          All Products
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

export default AllProducts;
