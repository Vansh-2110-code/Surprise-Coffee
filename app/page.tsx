'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroVideo } from '@/components/HeroVideo';
import { StorySplit } from '@/components/StorySplit';
import { ProductGrid } from '@/components/ProductGrid';
import { LabBanner } from '@/components/LabBanner';
import { TransparencySection } from '@/components/TransparencySection';
import { BrewGuide } from '@/components/BrewGuide';
import { Footer } from '@/components/Footer';
import { SearchModal } from '@/components/SearchModal';
import { ProductModal } from '@/components/ProductModal';
import { Product } from '@/data/coffeeData';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle } from 'lucide-react';

export default function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const { toastMessage } = useCart();

  return (
    <main className="min-h-screen bg-onyx-950 text-sand-50 relative selection:bg-gold-500 selection:text-black">
      {/* Editorial Navigation */}
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      {/* 1. Hero Section (Ambient Video Stream Background) */}
      <HeroVideo />

      {/* 2. Editorial Storytelling & Manifesto Parallax Split */}
      <StorySplit />

      {/* 3. Seasonal Harvest Product Collection */}
      <ProductGrid />

      {/* 4. The Lab & Barista Academy Split Media Showcase */}
      <LabBanner />

      {/* 5. Radical Transparency Origin & Pricing Ledger */}
      <TransparencySection />

      {/* 6. Interactive Brew Guide & Dynamic Extraction Stopwatch */}
      <BrewGuide />

      {/* 7. Refined Mega-Footer & Newsletter Dispatch */}
      <Footer />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={product => setActiveModalProduct(product)}
      />

      {/* Selected Product Quick View Modal */}
      {activeModalProduct && (
        <ProductModal
          product={activeModalProduct}
          onClose={() => setActiveModalProduct(null)}
        />
      )}

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 right-8 z-50 px-4 py-3 bg-onyx-900 border border-gold-500/50 text-sand-50 rounded-sm shadow-2xl flex items-center space-x-3 backdrop-blur-md"
          >
            <CheckCircle className="w-4 h-4 text-gold-400 shrink-0" />
            <span className="text-xs font-mono tracking-wide">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
