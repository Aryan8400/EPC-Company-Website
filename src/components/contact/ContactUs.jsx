import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const ContactUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittedSuccessfully, setIsSubmittedSuccessfully] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSubmittedSuccessfully(false); // Reset in case of re-submission

    // Simulate form submission (e.g., an API call)
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmittedSuccessfully(true);

    // Optionally reset form fields here
    e.target.reset();
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="container mx-auto p-6"
    >
      <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>

      <section className="mb-16">
        <h2 className="text-3xl font-semibold mb-6">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-lg font-medium text-gray-800">Name</label>
                <motion.input
                  whileFocus={{ scale: 1.01, boxShadow: "0 0 0 3px rgba(66, 153, 225, 0.5)" }}
                  transition={{ duration: 0.2 }}
                  type="text" id="name" name="name" className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary-light focus:border-primary-light" placeholder="Your Name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg font-medium text-gray-800">Email</label>
                <motion.input
                  whileFocus={{ scale: 1.01, boxShadow: "0 0 0 3px rgba(66, 153, 225, 0.5)" }}
                  transition={{ duration: 0.2 }}
                  type="email" id="email" name="email" className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary-light focus:border-primary-light" placeholder="Your Email" />
              </div>
              <div>
                <label htmlFor="message" className="block text-lg font-medium text-gray-800">Message</label>
                <motion.textarea
                  whileFocus={{ scale: 1.01, boxShadow: "0 0 0 3px rgba(66, 153, 225, 0.5)" }}
                  transition={{ duration: 0.2 }}
                  id="message" name="message" rows="5" className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary-light focus:border-primary-light" placeholder="Your Message"></motion.textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02, borderColor: "var(--color-accent)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.1 }}
                type="submit" className="w-full py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-primary-dark hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark"
                disabled={isSubmitting} // Disable button while submitting
              >
                {isSubmitting ? 'Submitting...' : 'Send Message'}
              </motion.button>
            </form>

            <AnimatePresence>
              {isSubmittedSuccessfully && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mt-6 p-4 bg-green-100 text-green-800 rounded-md text-center"
                >
                  Thank you for your message! We will get back to you shortly.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4">Our Office</h3>
            <p className="text-gray-700 mb-2"><strong>Address:</strong> 123 EPC Street, Industrial Area, City, Country</p>
            <p className="text-gray-700 mb-2"><strong>Phone:</strong> +977 9800000000</p>
            <p className="text-gray-700 mb-2"><strong>Email:</strong> info@epc.com</p>
            <div className="mt-6">
              <h3 className="text-2xl font-semibold mb-4">Find Us on Map</h3>
              {/* Placeholder for map - In a real application, you would embed a map here (e.g., Google Maps, OpenStreetMap) */}
              <div className="bg-gray-200 h-64 rounded-md flex items-center justify-center text-gray-600">
                Map Placeholder
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ContactUs;
