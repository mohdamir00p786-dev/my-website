import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useLocation } from 'react-router-dom';
import { useRef } from 'react';

const PageTransition = ({ children }) => {
  const containerRef = useRef(null);
  const location = useLocation();

  useGSAP(
    () => {
      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
        }
      );
    },
    {
      dependencies: [location.pathname],
    }
  );

  return <div ref={containerRef}>{children}</div>;
};

export default PageTransition;