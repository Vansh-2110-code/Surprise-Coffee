'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { ArrowRight, Check, Sparkles, Shield, Sun, Globe, Phone, Mail, MapPin, Truck } from 'lucide-react';

export const Footer: React.FC = () => {
  const { currency, setCurrency } = useCart();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2500);
  };

  const footerNav = [
    {
      title: 'Our Blends',
      links: [
        { label: 'Olive Backed Sunbird (100% Arabica)', href: '#products' },
        { label: 'Greater Racket-Tailed Drongo', href: '#products' },
        { label: 'Red Whiskered Bulbul (Medium Roast)', href: '#products' },
        { label: 'Flame Baked Woodpecker (100% Robusta)', href: '#products' },
        { label: 'Surprise Filter Coffee 500g (70:30)', href: '#products' },
        { label: 'Surprise Ultimate Pack 1 Kg', href: '#products' },
      ],
    },
    {
      title: 'Heritage & Science',
      links: [
        { label: 'The Baba Budan Legend', href: '#our-story' },
        { label: 'Kaapi Pudi Sakamma Tribute', href: '#our-story' },
        { label: 'Hassan Roasting Campus', href: '#roastery' },
        { label: 'Traditional Kaapi Brewing Guide', href: '#brew-guide' },
        { label: 'Western Ghats Terroir Ledger', href: '#transparency' },
      ],
    },
    {
      title: 'Customer Services',
      links: [
        { label: 'Track Order (Shiprocket)', href: 'https://surprisecoffee.shiprocket.co/', external: true },
        { label: 'WhatsApp Instant Ordering', href: 'https://wa.me/917829001007', external: true },
        { label: 'Sales: +91 9482 569 455', href: 'tel:+919482569455' },
        { label: 'Customer Care: +91 7829 001 007', href: 'tel:+917829001007' },
        { label: 'Business: +91 9901 013 523', href: 'tel:+919901013523' },
      ],
    },
  ];

  return (
    <footer className="bg-black text-sand-50 border-t border-white/10 pt-20 pb-12 film-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Manifesto Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-center">
          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400">
              Surprise Coffee Dispatch
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-sand-50 uppercase tracking-tight">
              Fresh Roast Dispatches & <br />
              <span className="editorial-italic lowercase text-gold-400 font-normal">exclusive</span> Karnataka Harvests
            </h3>
            <p className="text-xs sm:text-sm text-sand-400 font-light leading-relaxed max-w-md">
              Subscribe to receive updates on new single-estate micro-lots, brewing tips, and festive combo offers directly from our Hassan roastery.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="space-y-3 max-w-md lg:ml-auto">
              <div className="flex bg-onyx-900 border border-white/15 rounded-sm p-1.5 focus-within:border-gold-500 transition-colors">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-transparent px-4 py-2 text-xs font-mono text-sand-50 placeholder-sand-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gold-500 hover:bg-gold-400 text-onyx-950 text-xs font-mono font-bold uppercase tracking-wider transition-colors rounded-sm flex items-center space-x-1.5 shrink-0"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Subscribed</span>
                    </>
                  ) : (
                    <>
                      <span>Join</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-[10px] font-mono text-sand-500">
                Direct fresh roasting updates &bull; No spam &bull; Unsubscribe anytime
              </p>
            </form>
          </div>
        </div>

        {/* Middle Navigation & Contact Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-16 border-b border-white/10">
          {/* Brand Info & Address */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="https://surprisecoffee.in/wp-content/uploads/2021/10/only-logo-vect-1024x992-1.png"
                alt="Surprise Coffee"
                className="w-10 h-10 object-contain rounded-full border border-gold-500/40 p-0.5 bg-black"
              />
              <div>
                <span className="text-xl font-serif font-bold uppercase tracking-widest text-sand-50 block">
                  Surprise Coffee
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400">
                  BNR Enterprises
                </span>
              </div>
            </div>

            <p className="text-xs text-sand-400 font-light leading-relaxed max-w-sm">
              &ldquo;SURPRISE is Coffee & Coffee is SURPRISE!&rdquo; Delivering authentic South Indian Filter Coffee and artisan shade-grown single estate blends to coffee lovers across India.
            </p>

            <div className="space-y-2 text-xs font-mono text-sand-400 pt-2">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  Plot No 1, 118, S.No.115/P, Hassan Growth Centre, KIADB Industrial Area, Hassan, Karnataka - 573201
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span>Customer Care & WhatsApp: +91 7829 001 007</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span>sales@surprisecoffee.in | info@surprisecoffee.in</span>
              </div>
            </div>
          </div>

          {/* Nav Columns */}
          {footerNav.map(col => (
            <div key={col.title} className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-xs font-mono text-sand-400">
                {col.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="hover:text-gold-300 transition-colors flex items-center space-x-1"
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-sand-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Surprise Coffee (BNR Enterprises). All rights reserved.
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="https://instagram.com/surprisecoffeerys"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400 transition-colors"
            >
              Instagram (@surprisecoffeerys)
            </a>
            <a
              href="https://wa.me/917829001007"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors"
            >
              WhatsApp Support
            </a>
            <a
              href="https://surprisecoffee.shiprocket.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400 transition-colors"
            >
              Shiprocket Tracking
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
