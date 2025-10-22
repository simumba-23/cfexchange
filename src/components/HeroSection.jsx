import React from "react";

const HeroSection = () => {
  return (
    <section
      className="bg-[url('/images/hero.jpg')] bg-cover bg-center h-screen flex items-center justify-center text-center relative"
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 max-w-3xl p-8" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Learn, Explore, and Build Global Business Connections
        </h1>
        <p className="text-white mb-8 text-lg md:text-xl">
          Empowering entrepreneurs through tours, learning, and product inspiration.
        </p>
        <div className="space-x-4">
          <button className="px-6 py-3 bg-blue-600 text-green-600 rounded hover:bg-blue-700 transition" data-aos="fade-right">
            Explore Tours
          </button>
          <button className="px-6 py-3 bg-white text-blue-600 rounded hover:bg-gray-100 transition" data-aos="fade-left">
            Start Learning
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
