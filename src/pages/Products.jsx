import React from "react";
import { motion } from "framer-motion";
import { products } from "../data/Products";
import ProductCard from "../components/ProductCard";

const Products = () => {
  return (
    <div className="pt-24 max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <motion.h2
        className="text-4xl font-bold text-blue-700 mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Product Inspiration
      </motion.h2>

      {/* Description */}
      <motion.p
        className="text-gray-600 text-center max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Explore innovative products from around the world that inspire entrepreneurship,
        creativity, and sustainable business ideas.
      </motion.p>

      {/* Product Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex items-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Products;
