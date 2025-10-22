import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className=" items-center pt-24 max-w-5xl mx-auto px-4 py-16">
      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-blue-700 mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Contact Us
      </motion.h2>

      {/* Description */}
      <motion.p
        className="text-gray-700 text-center max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Have questions or want to collaborate? We’d love to hear from you!
        Reach out to us anytime, and our team will get back to you soon.
      </motion.p>

      {/* Contact Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
        <motion.div
          className="flex flex-col items-center bg-blue-50 p-6 rounded-2xl shadow hover:shadow-lg transition-shadow"
          whileHover={{ scale: 1.05 }}
        >
          <Mail className="text-blue-700 w-8 h-8 mb-3" />
          <h3 className="font-semibold text-blue-700">Email</h3>
          <p className="text-gray-700 text-sm">info@cfexchange.com</p>
        </motion.div>

        <motion.div
          className="flex flex-col items-center bg-white border p-6 rounded-2xl shadow hover:shadow-lg transition-shadow"
          whileHover={{ scale: 1.05 }}
        >
          <Phone className="text-blue-700 w-8 h-8 mb-3" />
          <h3 className="font-semibold text-blue-700">Phone / WhatsApp</h3>
          <p className="text-gray-700 text-sm">+255 793 993 836/ +255 749 266 047</p>
        </motion.div>

        <motion.div
          className="flex flex-col items-center bg-blue-50 p-6 rounded-2xl shadow hover:shadow-lg transition-shadow"
          whileHover={{ scale: 1.05 }}
        >
          <Clock className="text-blue-700 w-8 h-8 mb-3" />
          <h3 className="font-semibold text-blue-700">Business Hours</h3>
          <p className="text-gray-700 text-sm">Mon–Fri, 9:00 AM – 5:00 PM</p>
        </motion.div>
      </div>

      {/* Contact Form (Frontend Only) */}
      <motion.form
        className="bg-white rounded-2xl shadow-md p-8 max-w-lg mx-auto border"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Name</label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Message</label>
          <textarea
            placeholder="Write your message..."
            rows="4"
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <motion.button
          type="submit"
          className="w-full bg-blue-700 text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition-colors"
          whileTap={{ scale: 0.97 }}
        >
          Send Message
        </motion.button>
      </motion.form>
    </div>
  );
};

export default Contact;
