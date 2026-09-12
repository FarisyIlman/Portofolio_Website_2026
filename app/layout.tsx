// src/app/layout.tsx
import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Navbar } from '@/components/shared/Navbar';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.example'), // TODO: replace with your real deployed domain
  title: 'Farisy Ilman | Software Architecture & Intelligent Systems Portfolio',
  description:
    'Production-grade personal digital showcase highlighting advanced full-stack architectures, intelligent system solutions, and executive organization leadership.',
  openGraph: {
    title: 'Farisy Ilman | Software Architecture & Intelligent Systems Portfolio',
    description:
      'Full-stack systems, machine learning, and secure engineering — Farisy Ilman\'s portfolio.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farisy Ilman | Portfolio',
    description: 'Full-stack systems, machine learning, and secure engineering.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-[var(--color-trace-copper)]/30 selection:text-[var(--color-trace-copper)] bg-[var(--color-cyber-dark)] text-[var(--color-signal-white)]">
        <CustomCursor />
        {/* Global Persistent Navigation */}
        <Navbar />

        {/* Main Content Viewport */}
        <main className="relative min-h-dvh overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}