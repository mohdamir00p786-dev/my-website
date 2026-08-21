import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

const SmoothScroll = ({ children }) => {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.2,
      smoothTouch: 0.8,
      normalizeScroll: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    return () => smoother.kill();
  }, []);

  return (
    <div
      ref={wrapperRef}
      id="smooth-wrapper"
      className="relative w-full overflow-hidden"
    >
      <div
        ref={contentRef}
        id="smooth-content"
        className="relative w-full min-h-full"
      >
        {children}
      </div>
    </div>
  );
};

export default SmoothScroll;