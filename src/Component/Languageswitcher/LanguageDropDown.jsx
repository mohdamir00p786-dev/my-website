import React from 'react';
import LANGUAGE_DATA from '@/Component/Languageswitcher/Languageswitcherdata';

const LanguageDropDown = ({ isOpen, setSelectedLanguage, setIsOpen }) => {
  const handleSelectLanguage = (item) => {
    setSelectedLanguage(item);
    setIsOpen(false);
  };

  return (
    <div
      className={`absolute left-0 top-full mt-3 w-28 rounded-md border border-gray-200 bg-white p-2 shadow-lg transition-all duration-300 origin-top ${
        isOpen
          ? 'visible translate-y-0 scale-100 opacity-100'
          : 'invisible -translate-y-2 scale-95 opacity-0 pointer-events-none'
      }`}
    >
      {LANGUAGE_DATA.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => handleSelectLanguage(item)}
          className="flex w-full cursor-pointer items-center gap-1.5 lg:gap-3 rounded-md px-2 py-2 transition-colors hover:bg-gray-100"
        >
          <img
            src={item.flag}
            alt={item.language}
            className="lg:h-8 lg:w-8 w-6 h-6 rounded-full object-cover"
          />

          <span className="lg:text-sm text-[14px] font-medium text-gray-800">
            {item.code}
          </span>
        </button>
      ))}
    </div>
  );
};

export default LanguageDropDown;
