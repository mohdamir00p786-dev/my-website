import React, { useEffect, useRef, useState } from 'react';
import switchericon from '@/assets/icons/language switcher iicon.svg';
import { ChevronDown } from 'lucide-react';
import LanguageDropDown from './LanguageDropDown';

const Languageswitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  // Wrapper Ref
  const wrapper = useRef(null);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (wrapper.current && !wrapper.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  return (
    <div ref={wrapper} className="relative inline-block w-20 lg:w-24 shrink-0">
      <button
        onClick={handleToggle}
        className="flex w-full cursor-pointer items-center justify-between"
      >
        <img
          src={selectedLanguage?.flag || switchericon}
          alt="Language"
          className="lg:h-8 lg:w-8 w-6 h-6"
        />

        <span className="text-sm font-medium">
          {selectedLanguage?.code || 'EN'}
        </span>

        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${
            isOpen ? 'rotate-0' : '-rotate-90'
          }`}
        />
      </button>

      <LanguageDropDown
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        setSelectedLanguage={setSelectedLanguage}
      />
    </div>
  );
};

export default Languageswitcher;
