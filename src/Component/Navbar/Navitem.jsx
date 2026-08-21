import { Link } from 'react-router-dom';
import SubMenuItem from '@/Component/Navbar/SubmenuItem';
import MegaMenuItem from '@/Component/Navbar/MegaMenuItem';

export default function NavItem({ item, setdesktoptoggle, desktoptoggle }) {
  const showDiamond = item.id === 1 || desktoptoggle === item.id;

  if (item.type === 'link') {
    return (
      <li
        className={`${
          item.iscolor ? 'text-[#308071]' : 'text-[#000000]'
        } hover:text-[#308071]`}
      >
        <Link
          to={item.href}
          onMouseEnter={() => setdesktoptoggle(item.id)}
          onMouseLeave={() => setdesktoptoggle(null)}
          className="flex flex-col items-center mt-5 px-2 text-[13px] font-medium"
        >
          {item.label}

          {/* Always render the span */}
          <span
            className={`flex h-4 items-center justify-center rotate-90 select-none text-sm text-[#d6a84a] transition-opacity duration-300 ${
              showDiamond ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            ◆
          </span>
        </Link>
      </li>
    );
  }

  if (item.type === 'dropdown') {
    return (
      <SubMenuItem
        item={item}
        setdesktoptoggle={setdesktoptoggle}
        desktoptoggle={desktoptoggle}
      />
    );
  }

  if (item.type === 'mega-menu') {
    return (
      <MegaMenuItem
        item={item}
        setdesktoptoggle={setdesktoptoggle}
        desktoptoggle={desktoptoggle}
      />
    );
  }

  return null;
}
