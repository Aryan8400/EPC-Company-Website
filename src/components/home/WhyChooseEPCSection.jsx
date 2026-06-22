import React, { useRef } from 'react';
import { FaShieldAlt, FaUserCheck, FaStar } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';

const WhyChooseEPCSection = ({ id }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 }); // Reduced amount to trigger earlier

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 }, // Reduced initial y offset
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }, // Reduced duration
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <motion.section
      id={id}
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-16 bg-background-light"
    >
      <div className="container mx-auto text-center">
        <motion.h2
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-3xl sm:text-4xl font-bold text-primary-dark"
        >
          Why Choose EPC?
        </motion.h2>
        <motion.div
          className="flex flex-wrap justify-center gap-8 mt-10"
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="reason-card bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/4 text-center border-b-4 border-primary-dark">
            <FaShieldAlt className="text-4xl sm:text-5xl text-primary-dark mx-auto mb-4" />
            <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark">Safety First</h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Adherence to top safety standards and practices in every project.</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="reason-card bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/4 text-center border-b-4 border-primary-dark">
            <FaUserCheck className="text-4xl sm:text-5xl text-primary-dark mx-auto mb-4" />
            <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark">Certified Team</h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Our highly experienced and certified professionals guarantee quality work.</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="reason-card bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/4 text-center border-b-4 border-primary-dark">
            <FaStar className="text-4xl sm:text-5xl text-primary-dark mx-auto mb-4" />
            <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark">Reliable Service</h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Enjoy prompt, efficient, and trustworthy service that exceeds expectations.</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WhyChooseEPCSection;
