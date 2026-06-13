import React from 'react';
import Hero from '../components/sections/Hero';
import WhatWeBuild from '../components/sections/WhatWeBuild';
import ProcessTimeline from '../components/sections/ProcessTimeline';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import TechStack from '../components/sections/TechStack';
import About from '../components/sections/About';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import FAQ from '../components/sections/FAQ';
import CTA from '../components/sections/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <WhatWeBuild />
      <ProcessTimeline />
      <FeaturedProjects />
      <TechStack />
      <About />
      <WhyChooseUs />
      <FAQ />
      <CTA />
    </>
  );
};

export default Home;
