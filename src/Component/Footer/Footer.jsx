import React from 'react';
import { Link } from 'react-router-dom';
import FOOTER_LINKS from '@/Component/Footer/FooterData';
import saif from '@/assets/images/saif-logo-yellow.png';
import corner from '@/assets/svg/confetti-doodles.svg';
import Icon from '@/Component/Common/icon';
import Logo from '@/Component/Common/Logo';
import FooterLogo from '@/Component/Footer/Footerlogo';
const Footer = () => {
  return (
    <section className="relative w-full h-[360px] max-w-[1800px] mt-30">
      <div className="absolute -top-8 inset-0 z-10">
        <img src={corner} alt="" className="w-full h-full object-cover" />
      </div>
      {/* bg overlary */}
      <div className="absolute inset-0 -top-8 bg-[#136E5D]/90 z-20"></div>
      {/* whatsapp */}

      <div className="relative z-30">
        {/* whatsapp icon */}
        <Icon className="absolute -top-10 md:-top-12 left-4" />
        {/* main footer content */}
        <div className="grid grid-rows-4">
          <div className="flex items-center justify-center">
            <Logo className="text-amber-50 w-40 mt-1" />
          </div>
          <div>
            <ul className="flex items-center justify-center flex-wrap px-4 md:px-0 pt-8 text-white gap-2">
              {FOOTER_LINKS.map((item) => {
                return (
                  <li
                    key={item.id}
                    className="flex items-center justify-center"
                  >
                    <Link
                      to={item.href}
                      className="hover:text-[#D9AE63] transform flex items-center justify-center gap-3 text-[14px] transition-all duration-500"
                    >
                      {item.label}
                      <span
                        className="text-[#d6a84a] text-sm rotate-45 transform select-none"
                        aria-hidden="true"
                      >
                        ◆
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <FooterLogo />
          </div>
          <div className="md:border-b md:px-3 md:mt-3 md:mb-3 border-gray-400 mx-6 flex sm:flex-row justify-center flex-col items-center sm:justify-between md:gap-0 text-white">
            <p className="md:text-sm text-[14px]">
              © {new Date().getFullYear()}{' '}
              <span className="font-bold">Saif International</span> All Rights
              Reserved. | Designed and Maintained by{' '}
              <span className="font-bold">Frypan Graphics</span>
            </p>
            <span className="md:text-sm uppercase text-[14px] select-none cursor-pointer tracking-wider">
              EN - AR - FR
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
