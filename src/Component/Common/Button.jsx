import React from 'react';
import { Link } from 'react-router-dom';

const Button = () => {
  return (
    <Link
      to="/about"
      className="group relative mt-6 flex h-12 w-48 shrink-0 overflow-hidden bg-[#d9a85c] text-white font-semibold"
    >
      <div className="flex h-[200%] w-full flex-col transition-transform duration-500 ease-in-out group-hover:-translate-y-1/2">
        <span className="flex h-12 items-center justify-center gap-2">
          Learn More
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-500 group-hover:translate-x-1"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>

        <span className="flex h-12 items-center justify-center gap-2">
          More About Us
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
};

export default Button;
