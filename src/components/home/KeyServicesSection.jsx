import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const KeyServicesSection = ({ id }) => {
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
      className="bg-secondary-light py-16"
    >
      <div className="container mx-auto text-center">
        <motion.h2
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-3xl sm:text-4xl font-bold text-primary-dark"
        >
          Our Key Services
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
            className="service-card bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/4 text-center border-b-4 border-accent">
            <img src="https://media.istockphoto.com/id/1345962789/photo/electrician-engineer-uses-a-multimeter-to-test-the-electrical-installation-and-power-line.jpg?s=612x612&w=0&k=20&c=JZg0nF2yW9Kc-XCNNzYWXKQ8zRUsfO7t0WAZIiS3cbk=" alt="Electric Services" className="mx-auto mb-4 h-40 w-full object-cover border-4 border-primary-dark" />
            <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark">Electric</h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Expert wiring, installations, and reliable maintenance for all electrical needs.</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="service-card bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/4 text-center border-b-4 border-accent">
            <img src="https://f.hubspotusercontent30.net/hubfs/7718689/Solutions%20Pages%20Images/plumbing-service-vixxo-1556791832.jpg" alt="Plumbing Services" className="mx-auto mb-4 h-40 w-full object-cover border-4 border-primary-dark" />
            <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark">Plumbing</h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Comprehensive solutions for pipes, fittings, and efficient water systems.</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="service-card bg-white p-6 rounded-lg shadow-lg w-full sm:w-1/2 md:w-1/3 lg:w-1/4 text-center border-b-4 border-accent">
            <img src="https://www.rrc.ca/shs/wp-content/uploads/sites/36/2018/08/RRC-About-Safety-and-Health-Services-001-banner-Q8-1q5k0fu.jpg" alt="Safety Solutions" className="mx-auto mb-4 h-40 w-full object-cover border-4 border-primary-dark" />
            <h3 className="text-xl sm:text-2xl font-semibold text-primary-dark">Safety</h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Ensuring compliance, thorough inspections, and robust safety outfits.</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default KeyServicesSection;
