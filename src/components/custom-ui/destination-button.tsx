import React, { type ComponentPropsWithoutRef } from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Button, buttonVariants } from '../ui/button';

interface MicButtonProps
  extends ComponentPropsWithoutRef<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const DestinationButton: React.FC<MicButtonProps> = ({ className, ...props }) => {
  return (
    <div className="relative w-full inline-block ">
      <Button
        className={
          ' absolute left-0  p-7 text-xl sm:text-3xl text-transparent font-extrabold  z-0 bg-verde-900 w-full overflow-hidden ' +
          className
        }
        {...props}
      ></Button>
      <Button
        variant={'destination'}
        className={
          ' -translate-1 hover:translate-0 active:translate-0 text-verde-900 p-7 text-xl sm:text-3xl font-extrabold z-10 w-full overflow-hidden' +
          className
        }
        {...props}
      ></Button>
    </div>
  );
};
