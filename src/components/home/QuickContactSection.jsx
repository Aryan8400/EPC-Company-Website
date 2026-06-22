import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

const QuickContactSection = ({ id }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
  };

  return (
    <motion.section
      id={id}
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="bg-background-white text-primary-dark py-12 sm:py-16 text-center mb-8"
    >
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Ready to experience top-tier service?</h2>
      <Link to="/contact-us">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-accent text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-base sm:text-lg mt-6 sm:mt-8 hover:bg-accent-dark transition duration-300">
          Contact Us Now
        </motion.button>
      </Link>
    </motion.section>
  );
};

export default QuickContactSection;
