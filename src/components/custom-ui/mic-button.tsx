import React, { type ComponentPropsWithoutRef } from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Button, buttonVariants } from '../ui/button';

interface MicButtonProps
  extends ComponentPropsWithoutRef<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const MicButton: React.FC<MicButtonProps> = ({ ...props }) => {
  return <Button variant={'secondary'} {...props} />;
};
