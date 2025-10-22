import React from "react";
import { tours } from "../data/Tours";
import TourCard from "../components/TourCard";

const Tours = () => (
  <div className="pt-24 max-w-7xl mx-auto px-4 py-16">
    <h2 className="text-3xl font-bold mb-8">All Tours</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {tours.map(tour => <TourCard key={tour.id} tour={tour} />)}
    </div>
  </div>
);

export default Tours;
