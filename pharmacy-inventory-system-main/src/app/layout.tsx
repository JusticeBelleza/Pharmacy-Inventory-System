import { Geist, Geist_Mono, DM_Sans } from 'next/font/google';
import './globals.css';
import { AuthGuard } from '@/components/features';
import { Toaster } from '@/components/ui';
import { AuthProvider } from '@/contexts';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const dmSans = DM_Sans({
  variable: '--font-head',
  subsets: ['latin'],
});

const geistSans = Geist({
  variable: '--font-body',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-code',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'JBBMC',
  description: 'An Inventory Management System for J.B. Bringas Medical Clinic',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang='en'
      className={`${dmSans.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className='antialiased'>
        <AuthProvider>
          <AuthGuard>
            {children}
          </AuthGuard>
          <Toaster position='top-center' />
        </AuthProvider>
      </body>
    </html>
  );
}
