import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AboutUs from './components/about/AboutUs';
import Services from './components/Services';
import Project from './components/project/Project';
import SafetyStandards from './components/safety/SafetyStandards';
import ContactUs from './components/contact/ContactUs';
import ScrollToTop from './components/ScrollToTop';
// Import AboutUs component after creation

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Project />} />
            <Route path="/safety-standards" element={<SafetyStandards />} />
            <Route path="/contact-us" element={<ContactUs />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;
