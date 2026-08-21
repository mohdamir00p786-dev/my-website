import React from 'react';
import useHeroAnimation from '@/Component/Herosesction/useHeroAnimation';
import { useOutletContext } from 'react-router-dom';
const HeroSection = () => {
  const { isPreloaderComplete } = useOutletContext();

  const heroRef = useHeroAnimation(isPreloaderComplete);

  return (
    <section
      ref={heroRef}
      className="relative mt-20 overflow-hidden max-w-[1800px] mx-2 sm:mx-4 lg:mx-6 text-white min-h-screen"
      aria-label="Sustainability Strategy Video Section"
    >
      {/* Video Element - Properly Containerized */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          title="Sustainability corporate video"
        >
          <source
            src="https://saif.global/video/hero-video.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay: Taaki video ke upar text hamesha readable rahe */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Text Content - Fully Responsive */}
      <div className="relative z-10 flex min-h-screen max-w-4xl flex-col justify-end p-6 pb-24 sm:p-12 md:pb-32 lg:p-20">
        <h1 className="hero-reveal-text text-4xl leading-tight font-bold tracking-tight sm:text-5xl md:text-7xl md:leading-none">
          Sustainability is the Core of Our Strategy
        </h1>

        <p className="hero-reveal-text mt-4 text-lg leading-relaxed font-medium text-gray-200 sm:mt-6 md:text-2xl">
          Connects businesses worldwide through an efficient logistics network
          spanning over 55 countries, delivering the perfect blend of
          affordability and quality.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
