import NAVBAR_DATA from '@/Component/Navbar/NavbarData';
import Navitem from '@/Component/Navbar/Navitem';

const DesktopMenu = ({ desktoptoggle, setdesktoptoggle }) => {
  return (
    <div className="hidden lg:flex flex-1 justify-center">
      <ul className="flex items-center gap-2 font-medium">
        {NAVBAR_DATA.map((item) => (
          <Navitem
            key={item.id}
            item={item}
            desktoptoggle={desktoptoggle}
            setdesktoptoggle={setdesktoptoggle}
          />
        ))}
      </ul>
    </div>
  );
};

export default DesktopMenu;
