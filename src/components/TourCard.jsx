import React from "react";

const TourCard = ({ tour }) => (
  <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition duration-300">
    <img src={tour.image} alt={tour.name} className="w-full h-48 object-cover"/>
    <div className="p-4">
      <h3 className="text-lg font-bold">{tour.name}</h3>
      <p className="text-gray-600">{tour.location}</p>
      <p className="mt-2 text-gray-700">{tour.description}</p>
      <button className="mt-3 px-4 py-2 bg-blue-700 text-green-600 rounded hover:bg-blue-700">Join Tour</button>
    </div>
  </div>
);

export default TourCard;
