import NAVBAR_DATA from '@/Component/Navbar/NavbarData';
import MobileMenuNavItem from '@/Component/Navbar/MobileMenuNavItem';

const Mobilemenunav = ({ openDropdown, setOpenDropdown }) => {
  return (
    <ul className="mt-8 flex flex-col gap-4">
      {NAVBAR_DATA.map((item) => (
        <MobileMenuNavItem
          key={item.id}
          item={item}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
        />
      ))}
    </ul>
  );
};

export default Mobilemenunav;