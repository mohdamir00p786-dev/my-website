import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { SOCIAL_LINKS } from '@/Component/Footer/Footerlogodata';

const FooterLogo = () => {
  return (
    <div className="relative flex mt-3 flex-col items-center justify-center gap-8">
      <ul className="flex items-center justify-center gap-4">
        {SOCIAL_LINKS.map(({ id, label, href, icon }) => (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-500  hover:bg-[#D9AE63]"
            >
              <FontAwesomeIcon icon={icon} size="lg" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLogo;
