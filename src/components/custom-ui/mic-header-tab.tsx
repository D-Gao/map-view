import Link from 'next/link';
import React from 'react';

interface MicHeaderTabProps {
  name?: string;
  link?: string;
}

export const MicHeaderTab: React.FC<MicHeaderTabProps> = ({ name, link }) => {
  return (
    // Added 'group' here so children can react to the hover
    <div className="group flex flex-col items-center gap-1 cursor-pointer">
      {/* Top SVG: Starts invisible and moved UP (-translate-y-2). 
          On group-hover: becomes visible and moves to center. */}
      <svg
        className=" absolute w-5 h-5 text-verde-300 opacity-0 -translate-y-4 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-3"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M3 6C3 4.5 4 3 6 3H18C20 3 21 4.5 21 6L13.8 19.5C13.2 21 10.8 21 10.2 19.5L3 6Z" />
      </svg>

      <Link
        href={`${link || '#'}`}
        className="text-md font-extrabold text-foreground/70 transition-colors group-hover:text-foreground whitespace-nowrap"
      >
        {name}
      </Link>

      {/* Bottom SVG: Starts invisible and moved DOWN (translate-y-2). 
          On group-hover: becomes visible and moves to center. */}
      <svg
        className=" absolute w-5 h-5 text-verde-300 transform rotate-180 opacity-0 translate-y-6 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M3 6C3 4.5 4 3 6 3H18C20 3 21 4.5 21 6L13.8 19.5C13.2 21 10.8 21 10.2 19.5L3 6Z" />
      </svg>
    </div>
  );
};
