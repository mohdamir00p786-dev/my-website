import MarqueeRow from '@/Component/DiscoverProduct/MarqueeRow';
import FeatureSection from '@/Component/FeatureSection/FeatureSection';
import HeroSection from '@/Component/Herosesction/HersoSection';
import Worldwidenetwork from '@/Component/CountryScroller/Worldwidenetwork';
import React from 'react';

const Home = () => {
  return (
    <>
      <HeroSection />
      <FeatureSection />
      <MarqueeRow />
      <Worldwidenetwork />
    </>
  );
};

export default Home;
