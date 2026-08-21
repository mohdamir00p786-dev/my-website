import { useEffect, useState, useRef } from 'react';
import vector from '@/assets/video/ship-vector.mp4';
import GLOBAL_PRESENCE_DATA from '@/Component/CountryScroller/Worldwidedata';
import DetectCountry from '@/Component/CountryScroller/useCountrydetection';
import Worldwideanimation from '@/Component/CountryScroller/Worldwideanimation';
import useCountrytextAnimation from '@/Component/CountryScroller/useCountrytextAnimation';

const Worldwidenetwork = () => {
  const textref = useCountrytextAnimation();
  const containerRef = useRef(null);
  const listRef = useRef(null);
  const [countryCode, setCountryCode] = useState(null);

  useEffect(() => {
    const getCountry = async () => {
      const country = await DetectCountry();
      setCountryCode(country);
    };

    getCountry();
  }, []);

  return (
    <>
      <section className="relative h-screen overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={vector} type="video/mp4" />
        </video>

        <div className="relative z-10 grid h-full grid-cols-1 lg:grid-cols-2">
          {/* Left Side */}
          <div
            ref={containerRef}
            className="flex h-[597px] w-full flex-col overflow-hidden pl-4 pt-10"
          >
            <div ref={listRef} className="flex flex-col gap-3">
              {GLOBAL_PRESENCE_DATA.map((item) => (
                <span
                  key={item.id}
                  data-code={item.code}
                  className={`select-none text-4xl transition-all duration-500 ${
                    item.code === countryCode
                      ? 'scale-120 font-bold lg:pl-14 pl-10 sm:pl-16 text-5xl text-white'
                      : 'scale-100 font-semibold text-[#A8C4C1]'
                  }`}
                >
                  {item.country}
                </span>
              ))}
            </div>
          </div>

          <Worldwideanimation
            containerRef={containerRef}
            listRef={listRef}
            countryCode={countryCode}
          />

          {/* Right Side - Desktop Only */}
          <div
            ref={textref}
            className="hidden w-[500px] -translate-y-10 pt-30 lg:block lg:-translate-x-10 xl:translate-x-10"
          >
            <div className="grid grid-cols-2 gap-10">
              <div className="flex flex-col">
                <div className="flex items-start">
                  <span className="text-7xl font-bold leading-none text-white">
                    55
                  </span>
                  <span className="text-4xl font-semibold leading-none text-white">
                    +
                  </span>
                </div>

                <span className="mt-2 text-sm text-[#BFA463]">
                  Countries in Logistics Network
                </span>
              </div>

              <div className="flex flex-col">
                <div className="flex items-start">
                  <span className="text-7xl font-bold leading-none text-white">
                    2.5
                  </span>

                  <div className="ml-1 flex flex-col">
                    <span className="text-4xl font-semibold leading-none text-white">
                      +
                    </span>

                    <span className="mt-1 text-xl font-medium text-white">
                      MT
                    </span>
                  </div>
                </div>

                <span className="mt-2 text-sm text-[#BFA463]">
                  Food Items Transported & Delivered
                </span>
              </div>
            </div>

            <p className="paragraph mt-10 text-base font-medium leading-relaxed text-[#F0F5F4]">
              Our trading and processing operations align with global standards.
              By providing personalized service, we build long-lasting
              partnerships with our valued clients, suppliers, and employees.
              Saif International Limited connects businesses worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* ================= Mobile / Tablet Content ================= */}
      <section className="block px-6 py-10 lg:hidden">
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col">
            <div className="flex items-start">
              <span className="text-6xl font-bold leading-none text-[#5C5C5C]">
                55
              </span>
              <span className="text-3xl font-semibold leading-none text-[#BFA463]">
                +
              </span>
            </div>

            <span className="mt-2 text-sm text-[#BFA463]">
              Countries in Logistics Network
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-start">
              <span className="text-6xl font-bold leading-none text-[#5C5C5C]">
                2.5
              </span>

              <div className="ml-1 flex flex-col text-[#BFA463]">
                <span className="text-3xl font-semibold leading-none">+</span>
                <span className="text-lg font-medium">MT</span>
              </div>
            </div>

            <span className="mt-2 text-sm text-[#BFA463]">
              Food Items Transported & Delivered
            </span>
          </div>
        </div>

        <p className="paragraph mt-8 text-base leading-relaxed text-gray-700">
          Our trading and processing operations align with global standards. By
          providing personalized service, we build long-lasting partnerships
          with our valued clients, suppliers, and employees. Saif International
          Limited connects businesses worldwide.
        </p>
      </section>
    </>
  );
};

export default Worldwidenetwork;
