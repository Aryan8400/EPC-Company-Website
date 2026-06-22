import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const IntroSection = ({ id }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 }); // Reduced amount to trigger earlier

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 }, // Reduced initial y offset
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }, // Reduced duration
  };

  return (
    <motion.section
      id={id}
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-16 bg-background-white"
    >
      <div className="container mx-auto text-center">
        <motion.h2
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-3xl sm:text-4xl font-bold text-primary-dark"
        >
          About EPC
        </motion.h2>
        <motion.p
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-base sm:text-lg text-gray-600 mt-4 max-w-3xl mx-auto"
        >
          At EPC, we are dedicated to providing top-notch Electric, Plumbing, and Safety solutions for residential, commercial, and industrial clients. With years of experience and a team of certified professionals, we ensure reliable, efficient, and safe services every time.
        </motion.p>
      </div>
    </motion.section>
  );
};

export default IntroSection;
