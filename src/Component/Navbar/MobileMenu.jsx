import { useEffect, useState } from 'react';
import { X, Menu } from 'lucide-react';
import Languageswitcher from '../Languageswitcher/Languageswitcher';
import Mobilemenunav from './Mobilemenunav';

const MobileMenu = ({ mobiletoggle, setmobiletoggle }) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    document.body.style.overflow = mobiletoggle ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobiletoggle]);

  return (
    <section>
      <button
        onClick={() => setmobiletoggle(!mobiletoggle)}
        className="relative z-50 flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden border-2 border-[#d6a84a] lg:h-12 lg:w-12"
      >
        <Menu
          className={`absolute h-8 w-8 text-[#308071] transition-all duration-700 ease-in-out lg:h-10 lg:w-10 ${
            mobiletoggle
              ? '-rotate-180 scale-0 opacity-0'
              : 'rotate-0 scale-100 opacity-100'
          }`}
        />

        <X
          className={`absolute h-8 w-8 text-[#308071] transition-all duration-700 ease-in-out lg:h-10 lg:w-10 ${
            mobiletoggle
              ? 'rotate-0 scale-100 opacity-100'
              : 'rotate-180 scale-0 opacity-0'
          }`}
        />
      </button>

      {mobiletoggle && (
        <div
          className="
            fixed inset-0 z-40
            overflow-y-auto
            bg-white
            px-6 py-6
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          <div className="mt-3 flex items-center justify-between">
            <Languageswitcher />
          </div>

          <Mobilemenunav
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
          />
        </div>
      )}
    </section>
  );
};

export default MobileMenu;
