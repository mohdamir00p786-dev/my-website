import React from 'react';
import { Link } from 'react-router-dom';

const MobileMenuDropdown = ({ items = [] }) => {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Mobile submenu" className="w-full">
      <ul className="mt-4 flex flex-col">
        {items.map((subItem) => {
          const Icon = subItem.icon;
          return (
            <li
              key={subItem.id}
              className="pl-2 py-2 border-b border-[#e5e7eb] last:border-b-0"
            >
              <Link
                to={subItem.href}
                className="flex items-center gap-3 w-full text-xl text-[#2E2E2E] hover:text-[#308071] transition-colors duration-200"
              >
                {Icon && (
                  <Icon className="h-5 w-5 text-[#D9AE63] flex-shrink-0" />
                )}
                <span>{subItem.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MobileMenuDropdown;
