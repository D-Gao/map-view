import Image from 'next/image';
import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { InstagramPost } from './custom-ui/instagram-post';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'; // 👈 Import this

interface PostCardProps {
  src?: string;
}

export const InnerRamenCard: React.FC<PostCardProps> = ({ src }) => {
  return (
    // 1. Added 'justify-center' to align the whole group vertically if the container has height
    // 2. Note: 'w-30' is not a standard Tailwind class (jumps from 28 to 32). Changed to 'w-32' or use 'w-[7.5rem]'

    <Dialog>
      <DialogTrigger asChild>
        <div className="shadow-post active:cursor-grabbing cursor-grab group shrink-0 justify-center gap-1 w-52 overflow-hidden rounded-3xl">
          <div className="relative aspect-3/4 w-full bg-background p-1 rounded select-none">
            <Image
              draggable={false}
              src={src || ''}
              alt={src || 'MIC Image'}
              fill
              className="w-full h-full object-cover rounded-3xl"
            ></Image>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className=" bg-white p-0 rounded-2xl shadow-lg overflow-hidden  h-[60vh] sm:max-w-md flex"
      >
        <VisuallyHidden.Root>
          <DialogTitle>Instagram Post</DialogTitle>
        </VisuallyHidden.Root>
        <InstagramPost image={''}></InstagramPost>
        <Button type="button" variant="secondary" className=" absolute right-0 bottom-0">
          Close
        </Button>

        <VisuallyHidden.Root>
          <DialogFooter className="sm:justify-start">
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </VisuallyHidden.Root>
      </DialogContent>
    </Dialog>
  );
};
