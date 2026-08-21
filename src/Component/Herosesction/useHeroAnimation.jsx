import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const useHeroAnimation = (isPreloaderComplete) => {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      if (!isPreloaderComplete) return;

      const text = gsap.utils.toArray('.hero-reveal-text');

      if (!text.length) return;

      const mm = gsap.matchMedia();

      // Desktop / Tablet
      mm.add('(min-width: 768px)', () => {
        gsap.set(text, {
          y: 100,
          autoAlpha: 0,
        });

        gsap.to(text, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
          stagger: 0.18,
          delay: 0.15,
          ease: 'power3.out',
        });
      });

      // Mobile
      mm.add('(max-width: 767px)', () => {
        gsap.set(text, {
          y: 70,
          autoAlpha: 0,
        });

        gsap.to(text, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.15,
          delay: 0.15,
          ease: 'power3.out',
        });
      });

      return () => {
        mm.revert();
      };
    },
    {
      scope: heroRef,
      dependencies: [isPreloaderComplete],
    }
  );

  return heroRef;
};

export default useHeroAnimation;
