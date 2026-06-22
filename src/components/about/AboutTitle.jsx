import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AboutTitle = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-12 sm:py-16"
    >
      <h1 className="text-3xl sm:text-4xl font-bold text-primary-dark text-center">About Us</h1>
    </motion.div>
  );
};

export default AboutTitle;
