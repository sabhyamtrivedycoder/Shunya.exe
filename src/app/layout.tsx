import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'shunya.exe — Make Your Vibe-Coded Website Look Custom-Crafted',
  description:
    'shunya.exe helps founders and builders turn generic vibe-coded websites into high-craft, conversion-ready products — through done-for-you makeovers, interactive 3D web craft, and hands-on design systems.',
  openGraph: {
    title: 'shunya.exe — Vibe-Coded Website Design & Craft Agency',
    description:
      'Stop shipping websites that look AI-generated. Done-for-you UI upgrades, WebGL craft, live teardowns, and coaching for India and global builders.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#09090B',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#09090B] text-[#FAFAFA] antialiased selection:bg-[#10B981]/30 selection:text-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}
