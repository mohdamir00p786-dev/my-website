import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { DiscoverProduct } from '@/Component/DiscoverProduct/DiscoverProduct';
import {
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
} from '@/Component/DiscoverProduct/DiscoverProductData';

gsap.registerPlugin(useGSAP);

const MarqueeRow = () => {
  const wrapper = useRef(null);
  const left = useRef(null);
  const right = useRef(null);

  const timelineRef = useRef([]);

  useGSAP(
    () => {
      const leftEl = left.current;
      const rightEl = right.current;

      if (!leftEl || !rightEl) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const leftTimeline = gsap.to(leftEl, {
          x: -leftEl.scrollWidth / 2,
          duration: 55,
          ease: 'none',
          repeat: -1,
        });

        gsap.set(rightEl, {
          x: -rightEl.scrollWidth / 2,
        });

        const rightTimeline = gsap.to(rightEl, {
          x: 0,
          duration: 55,
          ease: 'none',
          repeat: -1,
        });

        timelineRef.current = [leftTimeline, rightTimeline];

        return () => {
          timelineRef.current.forEach((tl) => tl?.kill());
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([leftEl, rightEl], { x: 0 });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: wrapper }
  );

  const pauseMarquee = () => {
    timelineRef.current.forEach((tl) => tl?.pause());
  };

  const playMarquee = () => {
    timelineRef.current.forEach((tl) => tl?.resume());
  };

  return (
    <section
      ref={wrapper}
      className="w-full relative overflow-hidden flex flex-col leading-12 md:mt-8 mt-4"
    >
      <h1 className="text-[#585858] mb-12 text-2xl md:text-4xl uppercase pl-8">
        Discover Product
      </h1>
      <div
        ref={left}
        className="flex items-center gap-4"
        onMouseEnter={pauseMarquee}
        onMouseLeave={playMarquee}
      >
        <DiscoverProduct data={MARQUEE_ROW_1} />
      </div>

      <div
        ref={right}
        className="flex items-center gap-4"
        onMouseEnter={pauseMarquee}
        onMouseLeave={playMarquee}
      >
        <DiscoverProduct data={MARQUEE_ROW_2} />
      </div>
    </section>
  );
};

export default MarqueeRow;
