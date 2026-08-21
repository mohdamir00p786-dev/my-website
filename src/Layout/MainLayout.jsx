import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Navbar from '@/Component/Navbar/Navbar';
import PageTransition from '@/Pages/PageTransition';
import Footer from '@/Component/Footer/Footer';
import SmoothScroll from '@/Component/Animation/SmoothScroll';
import Preloader from '@/Component/Animation/Preloader';

const MainLayout = () => {
  const location = useLocation();
  const [isPreloaderComplete, setIsPreloaderComplete] = useState(false);

  useEffect(() => {
    setIsPreloaderComplete(false);
  }, [location.pathname]);

  return (
    <>
      {!isPreloaderComplete && (
        <Preloader
          key={location.pathname}
          onComplete={() => setIsPreloaderComplete(true)}
        />
      )}

      <Navbar />

      <SmoothScroll>
        <PageTransition>
          <Outlet context={{ isPreloaderComplete }} />
        </PageTransition>

        <Footer />
      </SmoothScroll>
    </>
  );
};

export default MainLayout;
