import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import Logo from '@/Component/Common/Logo';

const Preloader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const count = 8;
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsVisible(true);
    setIsPageLoaded(document.readyState === 'complete');

    const handleLoad = () => setIsPageLoaded(true);

    if (document.readyState === 'complete') {
      return undefined;
    }

    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  useGSAP(
    () => {
      if (!isPageLoaded) return;

      const preload = gsap.utils.toArray('.preloader-wall');
      const welcome = gsap.utils.toArray('.preloader-welcome');
      const logo = gsap.utils.toArray('.preloader-logo');

      gsap.set(logo, { autoAlpha: 1 });
      gsap.set(welcome, { autoAlpha: 0, y: 0, duration: 0.4 });

      const tl = gsap.timeline();

      tl.to(logo, {
        autoAlpha: 1,
        duration: 0.2,
        ease: 'power2.out',
      });

      tl.to(
        logo,
        {
          autoAlpha: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        '+=5.8'
      );

      tl.to(
        welcome,
        {
          autoAlpha: 1,
          y: -160,
          duration: 0.8,
          ease: 'power3.out',
        },
        '>-0.2'
      );

      tl.to(welcome, {
        duration: 0.7,
      });

      tl.to(
        welcome,
        {
          autoAlpha: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        '+=0.35'
      );

      tl.to(
        preload,
        {
          yPercent: -100,
          duration: 1.1,
          stagger: 0.09,
          ease: 'power4.inOut',
          onComplete: () => {
            gsap.set(preloaderRef.current, { display: 'none' });
            setIsVisible(false);
            onComplete?.();
          },
        },
        '>-0.2'
      );
    },
    { scope: preloaderRef, dependencies: [isPageLoaded] }
  );

  if (!isVisible) {
    return null;
  }

  return (
    <div
      ref={preloaderRef}
      className="pointer-events-none fixed inset-0 z-[9999] flex h-screen w-full"
    >
      <div className="preloader-logo-shell absolute inset-0 z-[10000] flex items-center justify-center">
        <div className="preloader-logo-wrap">
          <Logo
            variant="white"
            className="preloader-logo w-[160px] sm:w-[190px] md:w-[220px] lg:w-[240px]"
          />
        </div>
      </div>

      <div className="absolute inset-x-0 -bottom-16 z-[10000] flex justify-center px-4">
        <span
          className="
            preloader-welcome
            text-2xl
            font-extrabold
            uppercase
            text-white
            sm:text-3xl
            md:text-4xl
            lg:text-5xl
          "
        >
          Welcome
        </span>
      </div>

      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="preloader-wall h-full flex-1 bg-[#D9AE63]"
        />
      ))}
    </div>
  );
};

export default Preloader;
