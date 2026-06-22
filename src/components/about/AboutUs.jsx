import React from 'react';
import AboutTitle from './AboutTitle';
import CompanyMission from './CompanyMission';
import SafetyCertifications from './SafetyCertifications';
import TeamSection from './TeamSection';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0 }); // Reduced amount to trigger immediately

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0 // Removed delay
      }
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 }, // Slightly reduced initial y offset
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }, // Reduced duration
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="bg-white"
    >
      <motion.div variants={itemVariants}>
        <AboutTitle />
      </motion.div>
      <motion.div variants={itemVariants}>
        <CompanyMission />
      </motion.div>
      <motion.div variants={itemVariants}>
        <SafetyCertifications />
      </motion.div>
      <motion.div variants={itemVariants}>
        <TeamSection />
      </motion.div>
    </motion.div>
  );
};

export default AboutUs;
