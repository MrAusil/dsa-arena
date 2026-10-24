import type { Metadata } from 'next';
import { SessionProvider } from '@/lib/store/sessionContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'DSA Arena — Day 3: Arrays & Strings Mastery',
  description: 'Understand the logic. Visualize every step. Write the code. Complete interactive laboratory for first-year engineering students.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#E8EBE1] text-[#25282B] antialiased selection:bg-[#E4F3F7] selection:text-[#0799BD]">
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
