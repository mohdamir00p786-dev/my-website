import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import MobileMenudropdown from './MobileMenudropdown';

export default function MobileMenuNavItem({
  item,
  openDropdown,
  setOpenDropdown,
}) {
  const isOpen = openDropdown === item.id;

  if (item.type === 'link') {
    return (
      <li
        className={`cursor-pointer ${
          item.iscolor ? 'text-[#308071]' : 'text-[#2E2E2E]'
        } hover:text-[#308071]`}
      >
        <Link
          to={item.href}
          className="text-2xl font-medium tracking-normal transition-colors duration-300"
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="group w-full">
      <div
        className="flex items-center justify-between w-full cursor-pointer"
        onClick={() => setOpenDropdown(isOpen ? null : item.id)}
      >
        <button className="cursor-pointer text-2xl font-medium tracking-normal text-[#2E2E2E] transition-colors duration-300 group-hover:text-[#308071]">
          {item.label}
        </button>

        <ChevronDown
          className={`transition-transform duration-500 ${
            isOpen ? 'rotate-0' : '-rotate-90'
          } text-[#2E2E2E]`}
        />
      </div>

      {item.items && (
        <div
          className={`w-full overflow-hidden will-change-[max-height] transition-all duration-700 ease-in-out ${
            isOpen ? 'max-h-[600px] py-2 opacity-100' : 'max-h-0 py-0 opacity-0'
          }`}
        >
          <div className="mt-2 bg-white shadow-sm rounded-md">
            <MobileMenudropdown items={item.items} />
          </div>
        </div>
      )}
    </li>
  );
}
