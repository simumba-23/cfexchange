import React from "react";
import HeroSection from "../components/HeroSection";
import { tours } from "../data/Tours";
import TourCard from "../components/TourCard";

const Home = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Tours Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold mb-8 text-center" data-aos="fade-up">
          Featured Tours
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <div key={tour.id} data-aos="fade-up">
              <TourCard tour={tour} />
            </div>
          ))}
        </div>
      </section>

      {/* Learning Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6" data-aos="fade-up">
            Learn Entrepreneurship with Confidence
          </h2>
          <p className="text-gray-700 mb-12" data-aos="fade-up">
            Gain practical knowledge on starting, managing, and growing your business.
            Our curated resources cover business fundamentals, marketing strategies,
            product development, financial management, and global trade.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg hover:scale-105 transition" data-aos="zoom-in">
              <h3 className="font-bold text-xl mb-2">Startup Fundamentals</h3>
              <p className="text-gray-600">Learn the basics of starting and running a successful business.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:scale-105 transition" data-aos="zoom-in" data-aos-delay="100">
              <h3 className="font-bold text-xl mb-2">Marketing & Branding</h3>
              <p className="text-gray-600">Master strategies to grow your audience and create a strong brand identity.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg hover:scale-105 transition" data-aos="zoom-in" data-aos-delay="200">
              <h3 className="font-bold text-xl mb-2">Product Development</h3>
              <p className="text-gray-600">Understand sourcing, production, and design processes for your products.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
