import React from 'react';
import Banner from '../assets/banner-image.jpg';

const Hero = () => {
  return (
    <div className="relative h-[850px] w-full" id='hero-section'>

      <img
        src={Banner}
        alt="Banner"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30">
        <h1 className="text-5xl font-bold mb-4">Elegance in Every Stitch</h1>
        <p className="text-lg max-w-xl">
          Discover the Latest Women’s Trends
        </p>
        <button className="mt-6 bg-pink-500 hover:bg-pink-600 px-6 py-2 rounded-lg font-semibold">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
