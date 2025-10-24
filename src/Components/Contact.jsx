import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="bg-pink-50 py-16 px-6 lg:px-20" id="contact">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Contact Info Section */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Get in <span className="text-pink-500">Touch</span>
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We’d love to hear from you! Whether you have a question about our products, 
            orders, or anything else — our friendly team is ready to assist you.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-pink-500 text-xl" />
              <p className="text-gray-700">support@femora.com</p>
            </div>
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-pink-500 text-xl" />
              <p className="text-gray-700">+880 123 456 789</p>
            </div>
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-pink-500 text-xl" />
              <p className="text-gray-700">House 12, Road 3, Dhanmondi, Dhaka</p>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="flex gap-5 mt-8">
            <a href="#" className="text-pink-500 text-2xl hover:text-pink-600 transition">
              <FaFacebook />
            </a>
            <a href="#" className="text-pink-500 text-2xl hover:text-pink-600 transition">
              <FaInstagram />
            </a>
            <a href="#" className="text-pink-500 text-2xl hover:text-pink-600 transition">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Send Us a Message
          </h3>

          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message here..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-pink-500 text-white py-3 rounded-full font-medium hover:bg-pink-600 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
