import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { VideoProvider } from '@/context/VideoContext';
import { CustomCursor } from '@/components/CustomCursor';
import { CartDrawer } from '@/components/CartDrawer';
import { MotionControls } from '@/components/MotionControls';

export const metadata: Metadata = {
  title: 'Surprise Coffee — Refresh Your Senses | Authentic Filter Kaapi & Special Blends',
  description: 'Continuing the legendary Karnataka Kaapi legacy from Hassan and Chikmagalur. Discover 100% Arabica Special Blends (Sunbird, Drongo, Bulbul, Woodpecker) and authentic 70:30 South Indian Filter Coffee by BNR Enterprises.',
  keywords: [
    'Surprise Coffee',
    'South Indian Filter Coffee',
    'Kaapi',
    'Chikmagalur Coffee',
    'Hassan Coffee',
    'BNR Enterprises',
    'Olive Backed Sunbird Coffee',
    'Greater Racket-Tailed Drongo Coffee',
    'Flame Baked Woodpecker Coffee',
    'Red Whiskered Bulbul Coffee',
    'Special Blends',
    '70:30 Coffee Chicory',
    'Karnataka Coffee',
  ],
  openGraph: {
    title: 'Surprise Coffee — Refresh Your Senses',
    description: 'Authentic South Indian Filter Coffee & Special Blends from the Western Ghats of Karnataka. Roasting HQ in Hassan.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-onyx-950 text-sand-50 font-sans antialiased selection:bg-gold-500 selection:text-black">
        <VideoProvider>
          <CartProvider>
            <CustomCursor />
            {children}
            <CartDrawer />
            <MotionControls />
          </CartProvider>
        </VideoProvider>
      </body>
    </html>
  );
}
