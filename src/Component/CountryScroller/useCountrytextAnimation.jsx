import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const useCountrytextAnimation = () => {
  const textref = useRef(null);

  useGSAP(
    () => {
      const paragraph = gsap.utils.toArray('.paragraph');
      if (!paragraph.length) return;

      gsap.set(paragraph, { y: 150, autoAlpha: 0 });

      gsap.to(paragraph, {
        y: 0,
        autoAlpha: 1,
        duration: 1.4,
        stagger: 0.3,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: textref.current,
          start: 'top 65%',
          once: true,
        },
      });
    },
    { scope: textref }
  );

  return textref;
};

export default useCountrytextAnimation;
