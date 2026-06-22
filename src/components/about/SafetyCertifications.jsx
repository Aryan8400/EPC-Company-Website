import React, { useRef } from 'react';
import { FaCertificate } from 'react-icons/fa';
import EPCImage from '../../assets/EPC.jpg'; // Adjust path as needed
import { motion, useInView } from 'framer-motion';

const SafetyCertifications = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const safetyImageUrl = EPCImage;

  return (
    <motion.div
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-16 bg-white"
    >
      <section className="container mx-auto px-4 flex flex-col md:flex-row-reverse items-center md:space-x-reverse md:space-x-8">
        <motion.div variants={sectionVariants} className="md:w-1/2 mb-6 md:mb-0">
          <img src={safetyImageUrl} alt="Safety Standards" className="rounded-lg shadow-lg w-full h-auto object-cover" />
        </motion.div>
        <motion.div variants={sectionVariants} className="md:w-1/2 text-left">
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary-dark mb-3 sm:mb-4 flex items-center">
            <FaCertificate className="text-accent mr-3 text-3xl" /> Safety Standards & Certifications
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-3 sm:mb-4">
            Safety is at the core of everything we do. ETC Company adheres to the highest industry safety standards and regulations.
            All our professionals are rigorously trained and certified, ensuring every project is executed with the utmost care and compliance.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-base sm:text-lg">
            <li>ISO 9001:2015 Certified for Quality Management</li>
            <li>OSHA Compliant Practices</li>
            <li>Certified Master Electricians and Plumbers</li>
            <li>Regular Safety Audits and Training</li>
          </ul>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default SafetyCertifications;
