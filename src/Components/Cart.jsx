import React from "react";
import { Link } from "react-router-dom";

const Cart = ({ cartItems, setCartItems }) => {
  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const changeQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item))
    );
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.quantity * parseFloat(item.price.replace("$", "")),
    0
  );

  if (!cartItems || cartItems.length === 0) {
    return (
      <section className="py-16 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
          <p className="text-gray-600 mb-6">Your cart is empty 🛒</p>
          <Link to="/" className="bg-pink-500 text-white px-6 py-2 rounded-lg">Continue Shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Your Cart</h2>
        <div className="bg-white rounded-2xl shadow-md p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="py-2">Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="flex items-center gap-4 py-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <span className="font-medium text-gray-800">{item.name}</span>
                  </td>
                  <td className="text-gray-700">{item.price}</td>
                  <td className="text-gray-700">
                    <div className="flex items-center gap-2">
                      <button onClick={() => changeQuantity(item.id, -1)} className="px-2 py-1 border rounded">-</button>
                      <span className="px-3">{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, +1)} className="px-2 py-1 border rounded">+</button>
                    </div>
                  </td>
                  <td className="text-gray-700">${(item.quantity * parseFloat(item.price.replace("$", ""))).toFixed(2)}</td>
                  <td>
                    <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-600 font-medium">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-right mt-6">
            <h3 className="text-xl font-semibold text-gray-800">
              Total: <span className="text-pink-600">${total.toFixed(2)}</span>
            </h3>
            <button className="mt-4 bg-pink-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-pink-600 transition">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
