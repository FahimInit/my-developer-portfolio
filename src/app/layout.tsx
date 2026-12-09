import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { ViewModeProvider } from '@/components/layout/ViewModeProvider';
import { env } from '@/lib/env';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: 'Fahim | Full-Stack Developer — 3D Concept Store & Portfolio',
  description:
    'Explore Fahim’s interactive 3D Concept Store portfolio or switch to Classic View. Full-stack React, Next.js, and Node.js apps, demos, and project estimator.',
  openGraph: {
    title: 'Fahim | Full-Stack Developer — 3D Concept Store',
    description:
      'Walk through an interactive 3D tech market showcasing full-stack Next.js projects, skills, and Upwork project estimation.',
    type: 'website',
    url: env.NEXT_PUBLIC_SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fahim | Full-Stack Developer',
    description: 'Interactive 3D Concept Store & Next.js developer portfolio.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-canvas font-sans text-ink-primary antialiased">
        <ThemeProvider>
          <ViewModeProvider>{children}</ViewModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
