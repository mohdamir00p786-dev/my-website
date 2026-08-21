import saifLogoYellow from '../../assets/images/saif-logo-yellow.png';
import saifLogoWhite from '../../assets/images/saif-logo-white.png';

const logos = {
  yellow: saifLogoYellow,
  white: saifLogoWhite,
};

export default function Logo({
  variant = 'white',
  className,
  alt = 'Saif logo',
}) {
  const src = logos[variant] || logos.white;
  return (
    <img src={src} alt={alt} className={className} title="Saif International" />
  );
}
