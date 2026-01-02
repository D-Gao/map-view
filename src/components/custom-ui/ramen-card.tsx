import React from 'react';
import { MicButton } from './mic-button';
import { InnerRamenCard } from '../inner-ramen-card';

interface RamenCardProps {
  title?: string;
  italianTitle?: string;
  imageSrc?: string;
}

export const RamenCard: React.FC<RamenCardProps> = ({ title, italianTitle, imageSrc }) => {
  return (
    // 1. Added 'justify-center' to align the whole group vertically if the container has height
    // 2. Note: 'w-30' is not a standard Tailwind class (jumps from 28 to 32). Changed to 'w-32' or use 'w-[7.5rem]'
    <div className="group flex flex-col items-center justify-center gap-1 cursor-pointer">
      <MicButton>{title}</MicButton>

      <div className=" w-full bg-background p-1 rounded-3xl">
        <InnerRamenCard src={imageSrc || '/ramen-card-placeholder.png'} />
      </div>
      {/* 3. Changed 'align-middle' to 'text-center' */}
      <p className="text-center font-extrabold text-background text-xl">{italianTitle}</p>
    </div>
  );
};
