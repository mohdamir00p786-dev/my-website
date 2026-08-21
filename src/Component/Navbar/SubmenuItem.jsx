import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const SubmenuItem = ({ item, desktoptoggle, setdesktoptoggle }) => {
  const isOpen = desktoptoggle === item.id;

  const showDiamond = item.id === 1 || isOpen;

  return (
    <li
      className="relative"
      onMouseEnter={() => setdesktoptoggle(item.id)}
      onMouseLeave={() => setdesktoptoggle(null)}
    >
      <button className="flex flex-col items-center px-3 py-5 mt-5 text-[13px] font-medium text-black transition-colors duration-300 hover:text-[#308071] cursor-pointer">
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

      <ul
        className={`
          absolute
          left-0
          top-full
          min-w-[220px]
          overflow-hidden
          border-t-2
          border-[#d6a84a]
          bg-[#f0f0f0]
          shadow-lg
          transition-all
          duration-300
          ease-out
          ${
            isOpen
              ? 'translate-y-0 opacity-100 visible pointer-events-auto'
              : '-translate-y-4 opacity-0 invisible pointer-events-none'
          }
        `}
      >
        {item.items.map((subItem) => (
          <li key={subItem.id} className="border-b border-gray-200">
            <Link
              to={subItem.href}
              className="block origin-bottom px-5 py-3 text-[13px] text-black transition-colors duration-300 hover:bg-white hover:text-[#308071]"
            >
              {subItem.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default SubmenuItem;
