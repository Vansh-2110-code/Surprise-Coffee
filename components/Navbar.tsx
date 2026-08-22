'use client';

import React, { useState, useEffect } from 'react';
import { useCart, CURRENCIES, Currency } from '@/context/CartContext';
import { useVideoContext } from '@/context/VideoContext';
import { ShoppingBag, Search, Video, VideoOff, Menu, X, ChevronDown, Sparkles, Phone, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const { itemCount, openCart, currency, setCurrency } = useCart();
  const { isAmbientPaused, toggleAmbientVideos } = useVideoContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Special Blends', href: '#products' },
    { label: 'Filter Coffee', href: '#products' },
    { label: 'Value Combos', href: '#products' },
    { label: 'Our Story', href: '#our-story' },
    { label: 'Hassan Roastery', href: '#roastery' },
    { label: 'How to Brew', href: '#brew-guide' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-onyx-950/90 backdrop-blur-md border-b border-amber-900/30 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Mark */}
          <a
            href="#"
            className="group flex items-center space-x-3 focus:outline-none"
            aria-label="Surprise Coffee Home"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-gold-500/40 p-0.5 bg-black/60 shadow-lg group-hover:border-gold-400 transition-colors">
              <img
                src="https://surprisecoffee.in/wp-content/uploads/2021/10/only-logo-vect-1024x992-1.png"
                alt="Surprise Coffee Logo"
                className="w-full h-full object-contain rounded-full group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col items-start">
              <div className="flex items-center space-x-1.5">
                <span className="text-xl sm:text-2xl font-serif tracking-[0.18em] font-bold text-sand-50 uppercase group-hover:text-gold-400 transition-colors">
                  Surprise
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-gold-400 font-mono pl-1 border-l border-gold-500/40">
                  Coffee
                </span>
              </div>
              <span className="text-[9px] tracking-super-wide text-sand-400/80 uppercase font-mono hidden sm:block">
                Refresh Your Senses • Hassan, Karnataka
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs uppercase tracking-super-wide font-medium text-sand-200">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="relative py-1 hover:text-gold-300 transition-colors group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action Icons & Direct Order Links */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Track Order Shiprocket Link */}
            <a
              href="https://surprisecoffee.shiprocket.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-onyx-900 border border-white/10 text-[11px] font-mono uppercase tracking-wider text-sand-300 hover:text-gold-400 hover:border-gold-500/40 transition-colors"
              title="Track Your Shipment via Shiprocket"
            >
              <Truck className="w-3.5 h-3.5 text-gold-400" />
              <span>Track Order</span>
            </a>

            {/* Direct WhatsApp Order CTA */}
            <a
              href="https://wa.me/917829001007?text=Hello%20Surprise%20Coffee%20Team!%20I%20would%20like%20to%20know%20more%20about%20your%20coffee%20blends."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-[11px] font-mono uppercase tracking-wider text-emerald-300 hover:bg-emerald-900 transition-colors"
              title="Chat on WhatsApp"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            {/* Ambient Video Toggle */}
            <button
              onClick={toggleAmbientVideos}
              className="p-2 text-sand-300 hover:text-gold-400 transition-colors rounded-full hover:bg-white/5 relative group focus:outline-none"
              title={isAmbientPaused ? 'Resume Ambient Video' : 'Pause Ambient Video'}
              aria-label="Toggle Ambient Background Video"
            >
              {isAmbientPaused ? (
                <VideoOff className="w-4 h-4 text-amber-500" />
              ) : (
                <Video className="w-4 h-4" />
              )}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider bg-onyx-900 border border-white/10 text-sand-200 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {isAmbientPaused ? 'Play Videos' : 'Pause Videos'}
              </span>
            </button>

            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center space-x-1 py-1 px-2.5 rounded text-xs font-mono tracking-wider text-sand-300 hover:text-sand-50 hover:bg-white/5 border border-white/10 transition-colors"
                aria-label="Select Currency"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3 text-sand-400" />
              </button>

              <AnimatePresence>
                {isCurrencyDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-28 bg-onyx-900 border border-white/10 rounded shadow-2xl py-1 z-50 backdrop-blur-xl"
                  >
                    {(Object.keys(CURRENCIES) as Currency[]).map(currCode => (
                      <button
                        key={currCode}
                        onClick={() => {
                          setCurrency(currCode);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-mono flex items-center justify-between hover:bg-white/10 transition-colors ${
                          currency === currCode ? 'text-gold-400 font-bold' : 'text-sand-300'
                        }`}
                      >
                        <span>{currCode}</span>
                        <span className="text-sand-400">{CURRENCIES[currCode].symbol}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-sand-300 hover:text-gold-400 transition-colors rounded-full hover:bg-white/5 focus:outline-none"
              aria-label="Search catalog"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={openCart}
              className="relative p-2.5 text-sand-50 bg-gold-600/20 hover:bg-gold-500/30 border border-gold-500/40 rounded-full transition-all focus:outline-none group shadow-lg"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 text-gold-400 group-hover:scale-110 transition-transform" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold-400 text-onyx-950 text-[10px] font-mono font-bold rounded-full flex items-center justify-center animate-bounce">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-sand-300 hover:text-sand-50 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-[72px] left-0 w-full bg-onyx-950/95 border-b border-white/10 backdrop-blur-2xl z-40 px-6 py-8"
          >
            <div className="flex flex-col space-y-5 text-sm font-mono uppercase tracking-widest text-sand-200">
              {navLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2 border-b border-white/5 hover:text-gold-400 transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <Sparkles className="w-3.5 h-3.5 text-gold-400/60" />
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="https://surprisecoffee.shiprocket.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-onyx-900 border border-white/15 text-center text-xs font-mono uppercase tracking-widest text-sand-200 rounded flex items-center justify-center space-x-2"
                >
                  <Truck className="w-4 h-4 text-gold-400" />
                  <span>Track Order (Shiprocket)</span>
                </a>
                <a
                  href="https://wa.me/917829001007?text=Hello%20Surprise%20Coffee%20Team!%20I%20would%20like%20to%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-900/80 border border-emerald-500/50 text-center text-xs font-mono uppercase tracking-widest text-emerald-200 rounded flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Order via WhatsApp (+91 7829 001 007)</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
