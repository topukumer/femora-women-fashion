import React from "react";
import aboutImg from "../assets/about.jpg";

const About = () => {
  return (
    <section className="bg-pink-50 py-16 scroll-mt-[80px]">

      {/* Mission Section */}
      <div className=" text-center py-20 px-6 lg:px-20" id="about">
        <h3 className="text-3xl font-semibold text-gray-800 mb-4">
          Our Mission
        </h3>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          At <span className="text-pink-500 font-medium">FEMORA</span>, our mission 
          is to inspire confidence through fashion that celebrates every woman’s 
          individuality. We’re committed to sustainable sourcing, ethical 
          craftsmanship, and creating timeless pieces that make you feel 
          powerful inside and out.
        </p>
      </div>

      <div className="container mx-auto px-6 lg:px-12 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Text Section */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            About <span className="text-pink-500">FEMORA</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Welcome to <span className="font-semibold text-pink-600">FEMORA</span>, 
            where elegance meets confidence. We believe every woman deserves 
            to express her unique personality through fashion that feels both 
            timeless and empowering.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our collections are thoughtfully designed to bring sophistication 
            and comfort together. From chic handbags to trendy accessories, 
            each piece reflects our passion for modern femininity and sustainable style.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Whether you’re dressing for a special occasion or simply elevating 
            your daily look, FEMORA is here to make every moment a statement 
            of beauty and grace.
          </p>

          <button className="mt-8 bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition-all">
            Explore Our Collection
          </button>
        </div>

        {/* Image Section */}
        <div className="flex-1">
          <img
            src={aboutImg}
            alt="About FEMORA"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>
      </div>

      
    </section>
  );
};

export default About;
