import React from 'react';
import About from '../components/sections/About';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import CTA from '../components/sections/CTA';

const AboutPage = () => {
  return (
    <div className="pt-16">
      <About />
      <WhyChooseUs />
      <CTA />
    </div>
  );
};

export default AboutPage;
