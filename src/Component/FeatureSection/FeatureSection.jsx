import React from 'react';
import fifty from '@/assets/images/Fifty.png';
import Button from '@/Component/Common/Button';
import useFeatureAnimation from '@/Component/FeatureSection/useFeatureSectionAnimatio';
const FeatureSection = () => {
  const featureRef = useFeatureAnimation();
  return (
    <section
      ref={featureRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.95fr_1.05fr] items-center gap-12 lg:gap-14">
        <div
          aria-label="left-part"
          className="whitespace-nowrap relative min-h-[260px] sm:min-h-[400px]  lg:min-h-[460px] flex items-start justify-start"
        >
          <div className="relative z-10 max-w-full text-[#D9AE63]">
            <p className="hidden lg:block mb-3 text-sm sm:text-base uppercase tracking-[0.35em] font-semibold text-[#136E5D]">
              Since 1975
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl uppercase font-bold leading-[0.95] tracking-tight">
              Golden Jubilee
            </h1>
            <h4 className="mt-3 text-base sm:text-lg lg:text-xl uppercase tracking-[0.2em] text-[#B88B3F]">
              Celebration Year 1975-2025
            </h4>
            <div className="layer ffimage">
              <img src={fifty} alt="Logo.fifty" />
            </div>
          </div>
        </div>

        <div
          aria-label="right-part"
          className="text-reveal flex flex-col items-start justify-center max-w-[760px]"
        >
          <span className="inline-flex mt-8 items-center rounded-full border border-[#d9a85c]/30 bg-[#fff8ec] px-3 py-1 text-xs sm:text-sm font-medium uppercase tracking-[0.3em] pointer-events-none select-none text-[#b37a1f]">
            Trusted Global Partner
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl leading-tight font-semibold text-[#136E5D]">
            Saif International Limited delivers world-class products and
            tailor-made services.
          </h2>
          <p className="mt-4 max-w-[690px] text-sm sm:text-base leading-7 text-[#4A4A4A]">
            With seven generations of expertise, we deliver efficient, reliable
            trading and processing of grains, pulses, tea, coffee, spices, and
            more—meeting global standards and fostering lasting partnerships
            through personalized service.
          </p>
          <Button />
        </div>
      </div>
      <div className="mt-16 md:mt-0 w-full h-[2px] bg-[#C9DCD7]"></div>
    </section>
  );
};

export default FeatureSection;
