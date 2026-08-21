import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const useFeatureAnimation = () => {
  const featureRef = useRef(null);

  useGSAP(
    () => {
      const elements = gsap.utils.toArray('.text-reveal');
      const image = gsap.utils.toArray('.ffimage');

      const targets = [...elements, ...image];

      if (!targets.length) return;

      const mm = gsap.matchMedia();

      // Desktop
      mm.add('(min-width: 768px)', () => {
        gsap.set(targets, {
          y: 150,
          autoAlpha: 0,
        });

        gsap.to(targets, {
          y: 0,
          autoAlpha: 1,
          duration: 1.4,
          stagger: 0.3,
          ease: 'power4.out',

          scrollTrigger: {
            trigger: featureRef.current,
            start: 'top 65%',
            once: true,
          },
        });
      });

      // Mobile
      mm.add('(max-width: 767px)', () => {
        gsap.set(targets, {
          y: 70,
          autoAlpha: 0,
        });

        gsap.to(targets, {
          y: 0,
          autoAlpha: 1,
          duration: 1.1,
          stagger: 0.2,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: featureRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      });

      return () => {
        mm.revert();
      };
    },
    {
      scope: featureRef,
    }
  );

  return featureRef;
};

export default useFeatureAnimation;
