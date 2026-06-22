import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Safety Standards", path: "/safety-standards" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  const homePageNavLinks = [
    { name: "Home", path: "#home-hero" },
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" }, 
    { name: "Safety Standards", path: "/safety-standards" }, 
    { name: "Contact Us", path: "#home-contact" },
  ];

  const handleNavLinkClick = (e, path) => {
    if (location.pathname === "/" && path.startsWith("#")) {
      e.preventDefault();
      const element = document.getElementById(path.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else if (location.pathname !== "/" && path.startsWith("#")) {
        // If not on home page and clicking a home page section link, navigate to home and then scroll
        e.preventDefault();
        // Use a slight delay to ensure the page has time to navigate before scrolling
        setTimeout(() => {
            const element = document.getElementById(path.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }, 100); // Small delay
        window.location.href = `/${path}`;
    }
    setIsMenuOpen(false);
  };

  // Toggle menu
  const toggleMenu = (e) => {
    e?.stopPropagation();
    setIsMenuOpen((prev) => !prev);
  };

  // Close on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close when clicking outside
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  return (
    <nav className="bg-dark-blue-800 py-4 shadow-md font-sans fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center px-6">
        {/* Logo */}
        <Link
          to="/"
          className="text-white text-3xl font-extrabold tracking-wide"
        >
          EPC
        </Link>

        {/* Mobile Menu Button */}
        <motion.button
          ref={buttonRef}
          onClick={toggleMenu}
          className="md:hidden text-white focus:outline-none z-50 relative bg-transparent"
          aria-label="Toggle menu"
          whileTap={{ scale: 0.85 }}
        >
          {isMenuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </motion.button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {(location.pathname === "/" ? homePageNavLinks : navLinks).map((link) => (
            <li key={link.name}>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to={link.path}
                  onClick={(e) => handleNavLinkClick(e, link.path)}
                  className={`relative text-white text-lg font-medium transition-colors duration-300 ${
                    link.name === "Home" && location.pathname === "/"
                      ? "text-accent-red-hover font-bold border-b-2 border-accent-red-hover pb-1"
                      : location.pathname === link.path
                      ? "text-accent-red-hover font-bold border-b-2 border-accent-red-hover pb-1"
                      : "hover:text-accent-red-hover"
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu */}
      <motion.div
        ref={menuRef}
        initial={{ x: "100%" }}
        animate={{ x: isMenuOpen ? 0 : "100%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 right-0 h-screen w-2/3 bg-dark-blue-800 z-40 shadow-2xl rounded-bl-2xl flex flex-col pt-20 px-6 gap-6 md:hidden"
      >
        {(location.pathname === "/" ? homePageNavLinks : navLinks).map((link) => (
          <Link
            key={link.name}
            to={link.path}
            onClick={(e) => handleNavLinkClick(e, link.path)}
            className="block text-right text-white text-lg font-medium transition-colors duration-300 hover:text-accent-red-hover"
          >
            <motion.span
              whileHover={{ scale: 1.05, x: -5 }}
              transition={{ duration: 0.2 }}
              className={`inline-block ${
                link.name === "Home" && location.pathname === "/"
                  ? "text-accent-red-hover font-bold border-b-2 border-accent-red-hover pb-1"
                  : location.pathname === link.path
                  ? "text-accent-red-hover font-bold border-b-2 border-accent-red-hover pb-1"
                  : ""
              }`}>
              {link.name}
            </motion.span>
          </Link>
        ))}
      </motion.div>
    </nav>
  );
};

export default Navbar;
