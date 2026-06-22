import React from 'react';
import EPCImage from '../../assets/EPC.jpg';
import { motion } from 'framer-motion';

const HeroSection = ({ id }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0
      }
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.99 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
  };

  return (
    <motion.section
      id={id}
      className="relative min-h-screen py-20 flex items-center justify-center"
      style={{ backgroundImage: `url(${EPCImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <motion.div
        className="absolute inset-0 bg-primary-dark opacity-70"
        animate={{
          opacity: [0.7, 0.6, 0.7],
          scale: [1, 1.01, 1]
        }}
        transition={{
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      ></motion.div>
      {/* Particle Overlay (Example - requires a particle library or custom implementation) */}
      {/* For a simpler, yet attractive effect, we can use a subtle gradient animation */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{
          background: [
            "linear-gradient(to top right, rgba(247, 147, 30, 0.1), rgba(21, 50, 81, 0.1))",
            "linear-gradient(to bottom left, rgba(247, 147, 30, 0.1), rgba(21, 50, 81, 0.1))",
            "linear-gradient(to top right, rgba(247, 147, 30, 0.1), rgba(21, 50, 81, 0.1))",
          ]
        }}
        transition={{
          duration: 15,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      ></motion.div>
      <motion.div
        className="container mx-auto text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
        >
          Your Trusted Partner for Essential Services
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-md sm:text-lg md:text-xl text-white mt-4"
        >
          Providing expert Electrical, Plumbing, and Safety Solutions.
        </motion.p>
        <motion.div variants={itemVariants}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-accent text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-base sm:text-lg mt-6 sm:mt-8 hover:bg-accent-dark transition duration-300">
            Get a Free Quote
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;
