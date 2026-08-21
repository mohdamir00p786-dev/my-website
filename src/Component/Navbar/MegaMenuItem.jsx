import React from 'react';
import MegaMenuProduct from '@/Component/Navbar/MegaMenuProduct';
import { ChevronDown } from 'lucide-react';

const MegaMenuItem = ({ item, setdesktoptoggle, desktoptoggle }) => {
  const isOpen = desktoptoggle === item.id;

  const showDiamond = isOpen;

  return (
    <li
      className="relative"
      onMouseEnter={() => setdesktoptoggle(item.id)}
      onMouseLeave={() => setdesktoptoggle(null)}
    >
      <button className="flex cursor-pointer flex-col mt-5 items-center px-3 py-5 text-[13px] font-medium text-[#000000] transition-colors duration-300 hover:text-[#308071]">
        <div className="flex items-center gap-1">
          {item.label}

          <ChevronDown
            size={14}
            className={`transition-transform duration-300 ${
              isOpen ? 'rotate-0' : '-rotate-90'
            }`}
          />
        </div>

        {/* Diamond */}
        <span
          className={`flex h-4 items-center justify-center rotate-90 select-none text-sm text-[#d6a84a] transition-opacity duration-300 ${
            showDiamond ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          ◆
        </span>
      </button>

      {isOpen && <MegaMenuProduct items={item.items} />}
    </li>
  );
};

export default MegaMenuItem;
