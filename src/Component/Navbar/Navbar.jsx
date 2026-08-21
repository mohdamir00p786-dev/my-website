import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Logo from '@/Component/Common/Logo';
import DesktopMenu from '@/Component/Navbar/DesktopMenu';
import Languageswitcher from '@/Component/Languageswitcher/Languageswitcher';
import MobileMenu from '@/Component/Navbar/MobileMenu';

const Navbar = () => {
  const location = useLocation();
  const [mobiletoggle, setmobiletoggle] = useState(false);
  const [desktoptoggle, setdesktoptoggle] = useState(null);

  useEffect(() => {
    setmobiletoggle(false);
    setdesktoptoggle(null);
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 left-0 z-50 h-25 w-full bg-white">
      <div className="mx-auto flex h-full w-[96vw] max-w-7xl items-center">
        {/* Logo */}
        <Logo variant="yellow" className="w-40" />

        {/* Desktop Menu centered */}
        <DesktopMenu
          desktoptoggle={desktoptoggle}
          setdesktoptoggle={setdesktoptoggle}
        />

        {/* Language switcher on desktop */}
        <div className="hidden lg:flex items-center justify-end">
          <Languageswitcher />
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden ml-auto">
          <MobileMenu
            mobiletoggle={mobiletoggle}
            setmobiletoggle={setmobiletoggle}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
