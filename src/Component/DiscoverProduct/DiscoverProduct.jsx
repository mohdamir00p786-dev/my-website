import { Link } from 'react-router-dom';

export const DiscoverProduct = ({ data, direction }) => {
  const items = Array.isArray(data) ? data : [];
  return (
    <div className="flex items-center">
      {Array.from({ length: 2 }).map((_, ind) => {
        return (
          <div key={`copy-${ind}`} className="flex gap-4 whitespace-nowrap">
            {items.map((item) => {
              return (
                <div
                  key={`copyIndex-${ind}-${item.id}`}
                  className="flex items-center gap-6"
                >
                  <span>
                    <Link
                      to="/products"
                      className="text-[75px] text-[#5C5C5C] uppercase font-bold transition-colors duration-300 hover:text-[#d6a84a]"
                    >
                      {item.label}
                    </Link>
                  </span>
                  <span
                    className="text-[#d6a84a] text-xl rotate-45 transform select-none"
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
