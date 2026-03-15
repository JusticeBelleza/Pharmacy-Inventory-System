'use client';

import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main
      className='
        min-h-screen min-w-screen
        flex items-center justify-center
        bg-neutral-200
      '
    >
      {children}
    </main>
  );
}
