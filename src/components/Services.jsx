import React, { useRef } from 'react';
import { FaBolt, FaWrench, FaShieldAlt } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';

const Services = () => {
  const servicesData = [
    {
      icon: <FaBolt className="text-5xl text-accent mb-4" />,
      title: 'Electrical Works',
      description: 'Our certified electricians provide a full range of electrical services, from new installations and wiring upgrades to routine maintenance and emergency repairs. We ensure all work meets the highest safety standards and regulatory compliance, delivering efficient and reliable electrical solutions for your home or business.',
      listItems: [
        'Residential & Commercial Wiring',
        'Electrical Panel Upgrades',
        'Lighting Installation & Repair',
        'Troubleshooting & Diagnostics',
        'Generator & UPS Installation',
      ],
      imageUrl: 'https://media.istockphoto.com/id/1345962789/photo/electrician-engineer-uses-a-multimeter-to-test-the-electrical-installation-and-power-line.jpg?s=612x612&w=0&k=20&c=JZg0nF2yW9Kc-XCNNzYWXKQ8zRUsfO7t0WAZIiS3cbk=',
    },
    {
      icon: <FaWrench className="text-5xl text-accent mb-4" />,
      title: 'Plumbing Services',
      description: 'Our experienced plumbers offer comprehensive solutions for all plumbing needs. From routine repairs like leaky faucets and drain cleaning to complex installations such as water heaters and complete system overhauls, we ensure optimal functionality, water efficiency, and lasting reliability for your property.',
      listItems: [
        'Drain & Sewer Cleaning',
        'Water Heater Repair & Installation',
        'Pipe Leak Detection & Repair',
        'Fixture & Appliance Installation',
        'Emergency Plumbing Solutions',
      ],
      imageUrl: 'https://f.hubspotusercontent30.net/hubfs/7718689/Solutions%20Pages%20Images/plumbing-service-vixxo-1556791832.jpg',
    },
    {
      icon: <FaShieldAlt className="text-5xl text-accent mb-4" />,
      title: 'Safety & Compliance',
      description: 'We are dedicated to safeguarding your property and personnel through stringent safety solutions. Our services include meticulous safety inspections, thorough compliance audits, and provision of state-of-the-art safety equipment. We also offer expert training and consulting to help you implement robust safety protocols and adhere to all industry regulations.',
      listItems: [
        'Safety Audits & Risk Assessments',
        'Fire Safety System Management',
        'Emergency Preparedness Training',
        'Safety Equipment & PPE Supply',
        'Regulatory Compliance Consulting',
      ],
      imageUrl: 'https://www.rrc.ca/shs/wp-content/uploads/sites/36/2018/08/RRC-About-Safety-and-Health-Services-001-banner-Q8-1q5k0fu.jpg',
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="bg-white py-16"
    >
      <h1 className="text-3xl sm:text-4xl font-bold text-primary-dark text-center mb-12">Our Services</h1>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.08)" }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow-xl overflow-hidden border-b-4 border-accent group"
            >
              <img src={service.imageUrl} alt={service.title} className="w-full h-48 object-cover group-hover:scale-110 transition duration-500" />
              <div className="p-6">
                <div className="flex justify-center items-center mb-4">
                  {service.icon}
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-primary-dark mb-3 text-center">{service.title}</h2>
                <p className="text-base text-gray-700 leading-relaxed mb-4 text-center">{service.description}</p>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {service.listItems.map((item, idx) => (
                    <motion.span
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="inline-block bg-secondary-light text-primary-dark text-xs sm:text-sm px-3 py-1 rounded-full shadow-md hover:bg-secondary-dark hover:text-white transition duration-300">
                      {item}
                    </motion.span>
                  ))}
                </div>
                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="bg-accent text-white px-6 py-2 rounded-full text-base hover:bg-accent-dark transition duration-300">
                    Learn More
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Services;
