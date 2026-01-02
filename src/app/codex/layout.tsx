import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Chaos Codex',
  description: 'Codex section',
};

export default function CodexLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* 
        This style tag acts as a brute-force override. 
        It runs on the server and applies immediately.
        We use !important to ensure it overrides the global body class.
      */}
      <style>{`
        body { 
          background-color: #000000 !important;
        }
      `}</style>

      <main className=" h-dvh flex flex-col">{children}</main>
    </>
  );
}
