import React from 'react';
import Hero from '../../components/Hero/Hero';
import LogoCarousel from '../../components/LogoCarousel/LogoCarousel';
import Services from '../../components/Services/Services';

const Home = () => {
  return (
    <main>
      <Hero />
      <LogoCarousel />
      <Services />
    </main>
  );
};

export default Home;
