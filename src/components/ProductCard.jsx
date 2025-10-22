import React from "react";

const ProductCard = ({ product }) => (
  <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-56 object-cover"
    />
    <div className="p-4">
      <h3 className="text-lg font-semibold text-blue-700 mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{product.description}</p>
      <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
        Learn More →
      </button>
    </div>
  </div>
);

export default ProductCard;
