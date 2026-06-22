import React from 'react';
import HeroSection from './components/home/HeroSection';
import IntroSection from './components/home/IntroSection';
import KeyServicesSection from './components/home/KeyServicesSection';
import WhyChooseEPCSection from './components/home/WhyChooseEPCSection';
import QuickContactSection from './components/home/QuickContactSection';

const Home = () => {
  return (
    <div>
      <HeroSection id="home-hero" />
      <IntroSection id="home-intro" />
      <KeyServicesSection id="home-services" />
      <WhyChooseEPCSection id="home-why-choose-epc" />
      <QuickContactSection id="home-contact" />
    </div>
  );
};

export default Home;
