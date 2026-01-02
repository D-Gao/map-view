import type { Metadata } from 'next';
import '../globals.css';
import Header from '@/components/header';

export const metadata: Metadata = {
  title: 'M.I.C Ramen',
  description: ' Mic Ramen - Ramen Shop in Italy ',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Header />
      {children}
    </div>
  );
}
