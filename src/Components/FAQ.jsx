import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What makes FEMORA different from other brands?",
      answer:
        "FEMORA focuses on timeless elegance and comfort, blending modern fashion with premium materials designed to empower women with confidence and grace.",
    },
    {
      question: "Do you offer international shipping?",
      answer:
        "Yes! We proudly ship worldwide. Shipping times and costs vary depending on your location, and you can track your order in real time.",
    },
    {
      question: "Are your products made from sustainable materials?",
      answer:
        "Absolutely. Sustainability is at the heart of FEMORA. We use ethically sourced materials and ensure our designs are made with minimal environmental impact.",
    },
    {
      question: "Can I return or exchange an item?",
      answer:
        "Of course. We offer a hassle-free 7-day return and exchange policy, as long as the product is unused and in its original packaging.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can reach our friendly support team at support@femora.com or through the contact form on our website. We’re always here to help!",
    },
  ];

  return (
    <section className="bg-pink-50 min-h-screen py-16 px-6 lg:px-20 mt-scroll-20" id="faqs">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
          Frequently Asked <span className="text-pink-500">Questions</span>
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Everything you need to know about shopping with <span className="font-semibold text-pink-600">FEMORA</span>.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-5 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-800">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <FaChevronUp className="text-pink-500" />
                ) : (
                  <FaChevronDown className="text-pink-500" />
                )}
              </div>

              {openIndex === index && (
                <p className="mt-3 text-gray-600 leading-relaxed border-t border-pink-100 pt-3">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
