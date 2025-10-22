import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="pt-24 px-4 py-16 max-w-6xl mx-auto text-center md:text-left">
      {/* Header */}
      <motion.h2
        className="text-4xl font-bold text-blue-700 mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        About CF Exchange
      </motion.h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
        {/* Mission */}
        <motion.div
          className="bg-blue-50 rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-blue-700 mb-3">Our Mission</h3>
          <p className="text-gray-700 leading-relaxed">
            To empower entrepreneurs with practical knowledge, global exposure, 
            and access to resources that enable business growth and innovation.
          </p>
        </motion.div>

        {/* Vision */}
        <motion.div
          className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg border border-gray-100 transition-shadow duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-2xl font-semibold text-blue-700 mb-3">Our Vision</h3>
          <p className="text-gray-700 leading-relaxed">
            To be a leading global platform that bridges entrepreneurs, 
            innovators, and investors — building sustainable business ecosystems worldwide.
          </p>
        </motion.div>

        {/* Core Values */}
        <motion.div
          className="bg-blue-100 rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-blue-700 mb-3">Our Core Values</h3>
          <ul className="space-y-2 text-gray-700">
            <li>🌍 Integrity — We act with honesty and transparency.</li>
            <li>🤝 Collaboration — We grow stronger together.</li>
            <li>🚀 Innovation — We inspire creative problem-solving.</li>
            <li>💡 Impact — We focus on results that matter.</li>
          </ul>
        </motion.div>

        {/* Motto */}
        <motion.div
          className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-center items-center border border-gray-100 hover:shadow-lg transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h3 className="text-2xl font-semibold text-blue-700 mb-2">Our Motto</h3>
          <p className="text-gray-800 italic text-lg">
            “Learn. Connect. Grow. Exchange the Future.”
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
