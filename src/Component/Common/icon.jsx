import React from 'react';
import { Link } from 'react-router-dom';
import { RiWhatsappFill } from 'react-icons/ri';

const Icon = ({ className }) => {
  return (
    <Link to="/" className={className}>
      <RiWhatsappFill
        color="rgba(14,150,63,1)"
        className="text-5xl sm:text-5xl md:text-6xl"
      />
    </Link>
  );
};

export default Icon;
