import React, { useRef } from 'react';
import { FaLightbulb } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';

const CompanyMission = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const electricianImageUrl = 'https://media.istockphoto.com/id/1345962789/photo/electrician-engineer-uses-a-multimeter-to-test-the-electrical-installation-and-power-line.jpg?s=612x612&w=0&k=20&c=JZg0nF2yW9Kc-XCNNzYWXKQ8zRUsfO7t0WAZIiS3cbk=';

  return (
    <motion.div
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-16 bg-white"
    >
      <section className="container mx-auto px-4 flex flex-col md:flex-row items-center md:space-x-8">
        <motion.div variants={sectionVariants} className="md:w-1/2 mb-6 md:mb-0">
          <img src={electricianImageUrl} alt="Electrician at Work" className="rounded-lg shadow-lg w-full h-auto object-cover" />
        </motion.div>
        <motion.div variants={sectionVariants} className="md:w-1/2 text-left">
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary-dark mb-3 sm:mb-4 flex items-center">
            <FaLightbulb className="text-accent mr-3 text-3xl" /> Our Journey & Mission
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            ETC Company was founded with a vision to deliver unparalleled electrician, plumbing, and safety services.
            With over two decades of experience, we have grown into a trusted name, known for our precision, reliability, and unwavering commitment to client satisfaction.
            Our mission is to build lasting relationships through exceptional service, innovative solutions, and a steadfast dedication to the safety and well-being of our community.
          </p>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default CompanyMission;
