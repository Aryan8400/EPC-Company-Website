import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-white p-10">
      <div className="container mx-auto">
        {/* Top section */}
        <div className="flex flex-wrap justify-between items-start mb-8">
          {/* Left: About company */}
          <div className="w-full md:w-1/3 mb-6 md:mb-0 text-left">
            <h3 className="text-xl font-bold mb-4">Welcome to ETC Company</h3>
            <p className="text-gray-300">
              At ETC Company, we are dedicated to providing top-notch electrician, plumbing, and safety services.
              We are a leading company dedicated to building quality spaces with
              precision, reliability, and care.
            </p>
          </div>

          {/* Right: Navigation Links */}
          <div className="w-full md:w-2/3 flex flex-col md:flex-row justify-center md:justify-end md:space-x-6 space-y-2 md:space-y-0">
            <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ duration: 0.2 }}>
              <Link to="/" className="hover:text-accent">Home</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ duration: 0.2 }}>
              <Link to="/about-us" className="hover:text-accent">About Us</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ duration: 0.2 }}>
              <Link to="/services" className="hover:text-accent">Services</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ duration: 0.2 }}>
              <Link to="/projects" className="hover:text-accent">Projects</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ duration: 0.2 }}>
              <Link to="/safety-standards" className="hover:text-accent">Safety Standards</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} transition={{ duration: 0.2 }}>
              <Link to="/contact-us" className="hover:text-accent">Contact Us</Link>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom section */}
        <div className="flex flex-wrap justify-between items-center">
          {/* Social Media Icons */}
          <div className="w-full md:w-auto flex justify-center md:justify-start space-x-4 mb-4 md:mb-0">
            <motion.a whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }} href="https://www.facebook.com/login/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent"><FaFacebook size={24} /></motion.a>
            <motion.a whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }} href="https://twitter.com/i/flow/login" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent"><FaTwitter size={24} /></motion.a>
            <motion.a whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }} href="https://www.instagram.com/accounts/login/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent"><FaInstagram size={24} /></motion.a>
            <motion.a whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }} href="https://www.linkedin.com/login" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent"><FaLinkedin size={24} /></motion.a>
          </div>

          {/* Copyright */}
          <div className="w-full md:w-auto text-center md:text-right">
            <p className="text-gray-300">&copy; 2025 ETC. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
