import type { Metadata } from 'next';
import { Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/header';

const zenMaruGothic = localFont({
  src: [
    {
      path: '../fonts/ZenMaruGothic-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/ZenMaruGothic-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-zen-maru-gothic',
  display: 'swap', // 'swap' is the default, but being explicit is clear
});

const caprismo = localFont({
  src: [
    {
      path: '../fonts/Caprasimo-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-caprasimo',
  display: 'swap', // 'swap' is the default, but being explicit is clear
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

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
    <html lang="en">
      <body
        className={`${zenMaruGothic.variable} ${caprismo.variable} ${geistMono.variable} antialiased max-w-screen-2xl mx-auto `}
      >
        {children}
      </body>
    </html>
  );
}
