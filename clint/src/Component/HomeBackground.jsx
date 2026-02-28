import React, { useState, useEffect } from 'react';
import HomeDetiles1 from './HomeDetiles1';
const HomeBackground = () => {
  const slides = [
    {
      image: "/homebg1.jpg",
      title: <>Data<span className="text-pink-400">yaan</span></>,
      subtitle: "Overarching solutions in  Healthcare, Logistics, Data analytics, IoT, and Business management",
    },
    {
      image: "/homebg2.jpg",
      title: <>Explore <span className="text-cyan-400">Insights</span></>,
      subtitle: "On-time and Superior software and service to meet your demands",
    },
    {
      image: "/homebg3.jpg",
      title: <span  className="text-indigo-400">Datayaan</span>,
      subtitle: "Bringing innovative and futuristic solutions to our customers with cutting edge IT solutions",
    },
    {
      image: "/homebg.jpg",
      title: <>Join <span className="text-yellow-400">Datayaan</span></>,
      subtitle: "Start your path today",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <>
    <div className="relative w-full h-screen overflow-hidden">
      {/* Stack all images with fade */}
      {slides.map(({ image }, index) => (
        <img
          key={index}
          src={image}
          alt={`Slide ${index + 1}`}
          className={`
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-1000
            ${index === currentIndex ? 'opacity-100' : 'opacity-0'}
          `}
          style={{ transitionTimingFunction: 'ease-in-out' }}
        />
      ))}

      {/* Colorful Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/70 via-purple-900/60 to-pink-900/70"></div>

      {/* Content on top - dynamic based on currentIndex */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold italic">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
            {slides[currentIndex].title}
          </span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200">{slides[currentIndex].subtitle}</p>
        <div className="mt-6 flex space-x-4">
          <button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Get Started
          </button>
          <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 border border-white/30">
            Learn More
          </button>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`w-12 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-gradient-to-r from-pink-500 to-purple-500' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
    <HomeDetiles1/>
    </>
  );
};

export default HomeBackground;
