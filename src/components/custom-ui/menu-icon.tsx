import React from 'react';

interface MenuIconProps {
  className?: string;
  onClick?: () => void;
}

export const MenuIcon: React.FC<MenuIconProps> = ({ className, onClick }) => {
  return (
    <button className={className} onClick={onClick} aria-label="Menu">
      <svg
        className=" text-white"
        viewBox="0 0 512 512"
        fill="currentColor"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 96c0-13.255 10.745-24 24-24h464c13.255 0 24 10.745 24 24s-10.745 24-24 24H24c-13.255 0-24-10.745-24-24zm0 160c0-13.255 10.745-24 24-24h464c13.255 0 24 10.745 24 24s-10.745 24-24 24H24c-13.255 0-24-10.745-24-24zm0 160c0-13.255 10.745-24 24-24h464c13.255 0 24 10.745 24 24s-10.745 24-24 24H24c-13.255 0-24-10.745-24-24z"></path>
      </svg>
    </button>
  );
};
