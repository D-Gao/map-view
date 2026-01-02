'use client'; // Mark as client component

import { useRouter } from 'next/navigation';
import { DestinationButton } from '../custom-ui/destination-button'; // Update import path

export default function ScrollButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const router = useRouter();

  const handleScroll = () => {
    // Navigate to the hash ID
    router.push('/#destination');
  };

  return (
    <DestinationButton onClick={handleScroll} className={className}>
      {children}
    </DestinationButton>
  );
}
