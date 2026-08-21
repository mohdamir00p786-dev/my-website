import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Worldwideanimation = ({ containerRef, listRef, countryCode }) => {
  useGSAP(() => {
    const container = containerRef.current;
    const list = listRef.current;

    if (!container || !list || !countryCode) return;

    const targetCountry = list.querySelector(`[data-code="${countryCode}"]`);

    if (!targetCountry) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const containerCenter = container.offsetHeight / 2;

      const countryCenter =
        targetCountry.offsetTop + targetCountry.offsetHeight / 2;

      const targetY = containerCenter - countryCenter;

      gsap.set(list, {
        y: 0,
      });

      gsap.to(list, {
        y: targetY,
        duration: 2,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,

          onEnter: () => {
            gsap.to(list, {
              y: targetY,
              duration: 2,
              ease: 'power2.out',
            });
          },
        },
      });
    });

    mm.add('(max-width: 1023px)', () => {
      const containerCenter = container.offsetHeight / 2;

      const countryCenter =
        targetCountry.offsetTop + targetCountry.offsetHeight / 2;

      const targetY = containerCenter - countryCenter;

      gsap.set(list, {
        y: 0,
      });

      gsap.to(list, {
        y: targetY,
        duration: 2,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,

          onEnter: () => {
            gsap.to(list, {
              y: targetY,
              duration: 2,
              ease: 'power2.out',
            });
          },
        },
      });
    });

    return () => mm.revert();
  }, [countryCode]);

  return null;
};

export default Worldwideanimation;
