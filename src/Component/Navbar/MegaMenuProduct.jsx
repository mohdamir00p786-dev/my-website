import { Link } from 'react-router-dom';

const MegaMenuProduct = ({ items }) => {
  return (
    <ul
      className="mega-menu transform -translate-y-3
 border-t-2
          border-[#d6a84a]
          shadow-lg
          bg-[#f0f0f0] px-4 grid min-w-[500px] grid-cols-3 gap-2"
    >
      {items.map((product) => (
        <li
          key={product.id}
          className="px-2 border-b flex items-center gap-1 border-gray-200 py-2 group cursor-pointer"
        >
          <product.icon className="w-4 text-[#D9AE63]" />
          <Link
            to={product.href}
            className="text-[13px] font-medium  origin-bottom  transition-all duration-1000  hover:text-[#308071] text-[#136E5D] select-none "
          >
            {product.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default MegaMenuProduct;
