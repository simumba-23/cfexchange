import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-blue-600 text-white py-8 mt-12">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <p>© 2025 Entrepreneur Learning & Tours. All rights reserved.</p>
      <div className="flex justify-center space-x-4 mt-4">
        <FaFacebook className="hover:text-gray-300 cursor-pointer"/>
        <FaInstagram className="hover:text-gray-300 cursor-pointer"/>
        <FaLinkedin className="hover:text-gray-300 cursor-pointer"/>
        <FaYoutube className="hover:text-gray-300 cursor-pointer"/>
      </div>
    </div>
  </footer>
);

export default Footer;
