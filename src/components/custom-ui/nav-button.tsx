import React, { type ComponentPropsWithoutRef } from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Button, buttonVariants } from '../ui/button';
import { div } from 'framer-motion/client';

interface MicButtonProps
  extends ComponentPropsWithoutRef<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const NavButton: React.FC<MicButtonProps> = ({ ...props }) => {
  return (
    <div className="relative w-fit inline-block">
      <Button
        variant={'empty'}
        className=" absolute left-0  p-3.5 text-2xl font-black z-0 bg-verde-300 shadow-soft"
        {...props}
      ></Button>
    </div>
  );
};
