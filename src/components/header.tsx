import Link from 'next/link';
import Image from 'next/image';

import { MicHeaderTab } from './custom-ui/mic-header-tab';
import Logo from '@/assets/svgs/logo.svg';

export default function Header() {
  return (
    <header className=" z-50 border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between ">
          <div className=" order-2 md:order-0">
            <nav className="hidden gap-x-8 gap-4 md:flex flex-wrap flex-1 w-full">
              <MicHeaderTab name="EDICOLA" link="/#edicola"></MicHeaderTab>
              <MicHeaderTab name="MANGA" link="/codex"></MicHeaderTab>
              <MicHeaderTab name="MENÙ" link="/#menu"></MicHeaderTab>
              <MicHeaderTab name="TROVA UN RISTORANTE" link="/trova-un-ristorante"></MicHeaderTab>
              <MicHeaderTab name="CHI SIAMO" link="/chi-siamo"></MicHeaderTab>
              <MicHeaderTab name="CONTATTI" link="/contact"></MicHeaderTab>
            </nav>
            <nav className=" cursor-pointer ml-auto md:hidden  bg-verde-300 p-1.5 rounded-lg border-2 border-primary">
              <svg
                className=" text-white w-6 h-6"
                viewBox="0 0 512 512"
                fill="currentColor"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="10em"
                height="10em"
              >
                <path d="M0 96c0-13.255 10.745-24 24-24h464c13.255 0 24 10.745 24 24s-10.745 24-24 24H24c-13.255 0-24-10.745-24-24zm0 160c0-13.255 10.745-24 24-24h464c13.255 0 24 10.745 24 24s-10.745 24-24 24H24c-13.255 0-24-10.745-24-24zm0 160c0-13.255 10.745-24 24-24h464c13.255 0 24 10.745 24 24s-10.745 24-24 24H24c-13.255 0-24-10.745-24-24z"></path>
              </svg>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <Logo className="w-80" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
