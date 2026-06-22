import React, { useRef } from 'react';
import { FaShieldAlt, FaCertificate, FaToolbox, FaUsers, FaClipboardCheck } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';

const SafetyStandards = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 py-12"
    >
      <h1 className="text-5xl font-extrabold text-center text-gray-900 mb-16 relative">
        <span className="relative">Our Commitment to Safety Excellence</span>
      </h1>

      {/* Compliance Details Section */}
      <section className="bg-white shadow-xl rounded-lg p-8 mb-16 border-l-8 border-primary-dark">
        <h2 className="text-3xl font-bold text-primary-dark mb-6 flex items-center">
          <FaClipboardCheck className="text-accent mr-4" size={30} />
          Compliance Details
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          At EPC, our unwavering commitment to safety is at the core of every operation. Our procedures are meticulously crafted to not only meet but exceed national and international safety regulations and industry best practices.
        </p>
        <ul className="space-y-4 text-gray-800 text-base leading-relaxed">
          <li className="flex items-start">
            <FaShieldAlt className="text-accent mr-3 mt-1 flex-shrink-0" size={20} />
            <span>**Adherence to ISO 45001:** We strictly adhere to Occupational Health and Safety Management Systems, ensuring a systematic approach to workplace safety.</span>
          </li>
          <li className="flex items-start">
            <FaClipboardCheck className="text-accent mr-3 mt-1 flex-shrink-0" size={20} />
            <span>**Regulatory Compliance:** Our operations comply with all local electrical codes (e.g., NEC, BS 7671) and plumbing regulations, guaranteeing legality and safety.</span>
          </li>
          <li className="flex items-start">
            <FaCertificate className="text-accent mr-3 mt-1 flex-shrink-0" size={20} />
            <span>**Continuous Improvement:** Through regular audits and inspections, we ensure continuous compliance and proactively identify areas for improvement in our safety protocols.</span>
          </li>
          <li className="flex items-start">
            <FaToolbox className="text-accent mr-3 mt-1 flex-shrink-0" size={20} />
            <span>**Proactive Risk Management:** Comprehensive risk assessments are conducted for every project, allowing us to effectively mitigate potential hazards before they arise.</span>
          </li>
        </ul>
      </section>

      {/* Certifications Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-primary-dark text-center mb-10 relative">
          <span className="relative z-10">Our Certifications</span>
          <span className="absolute inset-x-0 bottom-0 h-1 bg-accent w-24 mx-auto"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-xl border border-gray-200 p-8 text-center group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-accent group-hover:h-full transition-all duration-500"></div>
            <img src="https://via.placeholder.com/100x100" alt="ISO 45001" className="mx-auto mb-6 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">ISO 45001 Certified</h3>
            <p className="text-gray-700 text-base">Certified for Occupational Health and Safety Management, reflecting our global standards.</p>
          </div>
          <div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-xl border border-gray-200 p-8 text-center group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-accent group-hover:h-full transition-all duration-500"></div>
            <img src="https://via.placeholder.com/100x100" alt="CE Certified" className="mx-auto mb-6 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">CE Certified Products</h3>
            <p className="text-gray-700 text-base">Ensuring adherence to stringent European safety, health, and environmental protection standards.</p>
          </div>
          <div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-xl border border-gray-200 p-8 text-center group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-accent group-hover:h-full transition-all duration-500"></div>
            <img src="https://via.placeholder.com/100x100" alt="OHSAS 18001" className="mx-auto mb-6 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">OHSAS 18001 Compliant</h3>
            <p className="text-gray-700 text-base">Demonstrating compliance with international standards for occupational health and safety management systems.</p>
          </div>
        </div>
      </section>

      {/* Training & Equipment Section */}
      <section>
        <h2 className="text-3xl font-bold text-primary-dark text-center mb-10 relative">
          <span className="relative z-10">Training & Advanced Equipment</span>
          <span className="absolute inset-x-0 bottom-0 h-1 bg-accent w-32 mx-auto"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-xl border border-gray-200 p-8 border-b-8 border-accent">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <FaUsers className="text-accent mr-3" size={25} />
              Employee Training
            </h3>
            <ul className="space-y-3 text-gray-800 text-base leading-relaxed pl-5">
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Mandatory comprehensive safety training for all new hires, setting a strong foundation.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Continuous professional development and specialized safety courses to keep skills sharp and updated.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Regular first aid and emergency response training, ensuring readiness for any situation.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Frequent refreshers on evolving safety protocols and new regulations to maintain peak compliance.</span>
              </li>
            </ul>
          </div>
          <div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-xl border border-gray-200 p-8 border-b-8 border-accent">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <FaToolbox className="text-accent mr-3" size={25} />
              Advanced Safety Equipment
            </h3>
            <ul className="space-y-3 text-gray-800 text-base leading-relaxed pl-5">
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Provision of high-quality Personal Protective Equipment (PPE), safeguarding our team on site.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Utilisation of modern, regularly inspected tools and machinery, ensuring reliability and efficiency.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Implementation of rigorous lockout/tagout procedures for electrical safety, preventing accidental startups.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">•</span>
                <span>Advanced gas detection and confined space entry equipment, for safe operations in challenging environments.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default SafetyStandards;
