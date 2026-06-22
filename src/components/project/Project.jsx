import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Project = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0 });

  const projects = [
    {
      id: 1,
      category: 'Residential',
      title: 'Modern Home Electrical',
      description: 'Complete electrical installation for a new residential building, including smart home integration and energy-efficient lighting.',
      image: 'https://imgs.search.brave.com/2UjB96QlkVz2b-GypSvoxfHihBeqBviJz_TyQmOvotw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9lbGVj/dHJpY2FsLXBhbmVs/LXBhbmVscy1ob21l/LTkwNDMwMTE4Lmpw/Zw',
    },
    {
      id: 2,
      category: 'Residential',
      title: 'Luxury Villa Plumbing',
      description: 'Installation of high-end plumbing fixtures and a comprehensive water management system for a luxury villa.',
      image: 'https://imgs.search.brave.com/ikb-YnjfgMnL3q3AZf01fm2TqWk681N5-2FvuZLxbLA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9jb3Bw/ZXItcGx1bWJpbmct/aW5zdGFsbGF0aW9u/LXBvbHlldGh5bGVu/ZS1wdmMtMTczMDk2/NTUuanBn',
    },
    {
      id: 3,
      category: 'Residential',
      title: 'Apartment Complex Safety Systems',
      description: 'Implementation of fire detection, alarm systems, and emergency lighting for a multi-story apartment complex.',
      image: 'https://imgs.search.brave.com/S2xzPrrz4ayw8EK3z3pmUC4AJa18prA3uYLz3fjHY4E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8ya3Jl/dy5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjMvMDcvcHJl/dmVudGluZy1hcGFy/dG1lbnQtYnJlYWst/aW5zLWFuZC1pbnRy/dXNpb25zXy10aGUt/cm9sZS1vZi1zZWN1/cml0eS1hbGFybS1z/eXN0ZW1zLWluLWFw/YXJ0bWVudC1jb21w/bGV4ZXMtMi1rcmV3/LXNlY3VyaXR5LWFu/ZC1zdXJ2ZWlsbGFu/Y2UuanBlZw',
    },
    {
      id: 4,
      category: 'Commercial',
      title: 'Office Building Electrical Upgrade',
      description: 'Complete electrical system upgrade for a modern office building, focusing on energy efficiency and network infrastructure.',
      image: 'https://imgs.search.brave.com/4oxd4UdSjhghDhWOIHv_GCEbMKqmqExRlqFWy7V9KQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oYXdr/ZXllZWxlY3RyaWMu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIzLzA0L2lTdG9j/ay0xMzMzMTY3MDEw/LTEtZTE2ODI2MTQx/Njg0NjUuanBn',
    },
    {
      id: 5,
      category: 'Commercial',
      title: 'Restaurant Kitchen Plumbing',
      description: 'Specialized plumbing solutions for a commercial restaurant kitchen, including grease traps and high-capacity drainage systems.',
      image: 'https://imgs.search.brave.com/_E3-EdwwRgtDNYswuNo382K88lbo-RHz0FwuZcGW_IE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/emlwcmVjcnVpdGVy/LmNvbS9zdmMvZm90/b21hdC9wdWJsaWMt/emlwcmVjcnVpdGVy/L2Ntcy80NjU0NDQ0/NDhQbHVtYmluZ0lu/c3BlY3Rvci5qcGc9/d3MxMjgweDk2MA',
    },
    {
      id: 6,
      category: 'Commercial',
      title: 'Retail Store Fire Safety',
      description: 'Installation and certification of advanced fire suppression and alarm systems for a large retail store.',
      image: 'https://imgs.search.brave.com/ikb-YnjfgMnL3q3AZf01fm2TqWk681N5-2FvuZLxbLA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9jb3Bw/ZXItcGx1bWJpbmct/aW5zdGFsbGF0aW9u/LXBvbHlldGh5bGVu/ZS1wdmMtMTczMDk2/NTUuanBn',
    },
    {
      id: 7,
      category: 'Industrial',
      title: 'Factory Automation Electrical',
      description: 'Robust electrical infrastructure for a new manufacturing plant, supporting heavy machinery and automated production lines.',
      image: 'https://imgs.search.brave.com/S2xzPrrz4ayw8EK3z3pmUC4AJa18prA3uYLz3fjHY4E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8ya3Jl/dy5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjMvMDcvcHJl/dmVudGluZy1hcGFy/dG1lbnQtYnJlYWst/aW5zLWFuZC1pbnRy/dXNpb25zXy10aGUt/cm9sZS1vZi1zZWN1/cml0eS1hbGFybS1z/eXN0ZW1zLWluLWFw/YXJ0bWVudC1jb21w/bGV4ZXMtMi1rcmV3/LXNlY3VyaXR5LWFu/ZC1zdXJ2ZWlsbGFu/Y2UuanBlZw',
    },
    {
      id: 8,
      category: 'Industrial',
      title: 'Chemical Plant Piping Systems',
      description: 'Design and installation of complex piping systems for a chemical processing plant, adhering to strict safety standards.',
      image: 'https://imgs.search.brave.com/0LS2hMQfaCrEuXY8_y9hbCKCOTIrdAww2BbohA5XZ5c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmVyZ3Vzb25pbmR1/c3RyaWFsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMy8w/NC9DaGVtaWNhbC1z/Y3J1YmJlci1waXBp/bmctcmVwbGFjZW1l/bnQtaGVyby5qcGc',
    },
    {
      id: 9,
      category: 'Industrial',
      title: 'Warehouse Security & Access Control',
      description: 'Integrated security systems, including CCTV, access control, and perimeter alarms for a large industrial warehouse.',
      image: 'https://imgs.search.brave.com/iLzKewD1lL3U7a1DRcupsYg4HRi4TCamPB_W4EZUk8M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vYWN0aW9u/MXN0LmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvQWN0aW9uLTFz/dC1Mb3NzLVByZXZl/bnRpb24tS2V5cy1M/b2Nrc21pdGhzLVNl/Y3VyaXR5LVN5c3Rl/bXMtT3JhbmdlLUNv/dW50eS1XYXJlaG91/c2UtQWNjZXNzLUNv/bnRyb2wtU2VjdXJp/dHktVGlwcy0xMDI0/eDU3Ni5qcGc',
    },
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handlePrevClick = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-12">
        Our Projects & Portfolio
      </h1>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveCategory('All')}
          className={`px-6 py-2 rounded-full text-lg font-semibold transition-colors duration-300 
            ${activeCategory === 'All' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-blue-100'}`}
        >
          All
        </button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={() => setActiveCategory('Residential')}
          className={`px-6 py-2 rounded-full text-lg font-semibold transition-colors duration-300 
            ${activeCategory === 'Residential' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-blue-100'}`}
        >
          Residential
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={() => setActiveCategory('Commercial')}
          className={`px-6 py-2 rounded-full text-lg font-semibold transition-colors duration-300 
            ${activeCategory === 'Commercial' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-blue-100'}`}
        >
          Commercial
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={() => setActiveCategory('Industrial')}
          className={`px-6 py-2 rounded-full text-lg font-semibold transition-colors duration-300 
            ${activeCategory === 'Industrial' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-blue-100'}`}
        >
          Industrial
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentProjects.map(project => (
          <div key={project.id} className="bg-white rounded-xl shadow-xl border border-gray-200 border-t-4 border-accent overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-3 leading-tight">{project.title}</h3>
              <p className="text-gray-600 text-base leading-relaxed">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-10 space-x-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={handlePrevClick}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300
            ${currentPage === 1 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-dark-blue-800 text-white hover:bg-accent-red-hover hover:text-dark-blue-800'}`}
        >
          Previous
        </motion.button>
        {[...Array(totalPages).keys()].map(number => (
          <motion.button
            key={number + 1}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={() => paginate(number + 1)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300
              ${currentPage === number + 1 ? 'bg-accent text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            {number + 1}
          </motion.button>
        ))}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={handleNextClick}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300
            ${currentPage === totalPages ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-dark-blue-800 text-white hover:bg-accent-red-hover hover:text-dark-blue-800'}`}
        >
          Next
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Project;
