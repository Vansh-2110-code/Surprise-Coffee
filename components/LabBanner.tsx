'use client';

import React from 'react';
import { useVideoInView } from '@/hooks/useVideoInView';
import { Award, BookOpen, Coffee, MapPin, ArrowRight, ShieldCheck, Sparkles, Phone, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

export const LabBanner: React.FC = () => {
  const videoRef = useVideoInView({ threshold: 0.15 });

  const labVideoSrc = 'https://videos.pexels.com/video-files/2675510/2675510-hd_1920_1080_24fps.mp4';
  const labPoster = 'https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-11-at-11.47.43-AM.jpeg';

  const locations = [
    { name: 'Hassan Roastery HQ', type: 'BNR Enterprises, Hassan Growth Centre, KIADB', state: 'Karnataka' },
    { name: 'Chikmagalur Sourcing', type: 'Chandragiri & Baba Budan Shade Estates', state: 'Karnataka' },
    { name: 'Direct Customer Care', type: '+91 7829 001 007 / Shiprocket Pan-India', state: 'All India' },
  ];

  return (
    <section id="roastery" className="w-full bg-onyx-950 border-t border-b border-white/10 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        {/* Left Side: Ambient Video Showcase */}
        <div className="lg:col-span-6 relative bg-black min-h-[380px] lg:min-h-full overflow-hidden">
          <video
            ref={videoRef}
            src={labVideoSrc}
            poster={labPoster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover opacity-90 scale-100 hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-onyx-950/90 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-transparent to-transparent lg:hidden" />

          {/* Micro Telemetry Badge */}
          <div className="absolute top-6 left-6 z-10 px-3 py-1.5 bg-onyx-950/85 backdrop-blur-md border border-gold-500/40 rounded-sm">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-400">
              BNR Enterprises • Hassan Industrial Facility
            </span>
          </div>
        </div>

        {/* Right Side: Editorial Copy & Roastery Mastery */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between bg-onyx-900/90 backdrop-blur-sm">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400 block mb-3">
              03 • Roasting Mastery & Packaging
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-sand-50 uppercase tracking-tight leading-tight">
              The Hassan <br />
              <span className="editorial-italic lowercase font-normal text-gold-400">roasting</span> Facility
            </h2>

            <p className="mt-6 text-sm sm:text-base text-sand-300 font-light leading-relaxed">
              At Surprise Coffee, our in-house master roasters carefully select graded Karnataka green beans, roasting them to their full sensory potential under precise thermal profiling. Later, the coffee is ground to specific micrometric grind sizes required for different brewing styles.
            </p>

            {/* Feature Modules */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-onyx-950/60 border border-white/5 rounded-sm">
                <ShieldCheck className="w-4 h-4 text-gold-400 mb-2" />
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sand-100">
                  Flat-Bottom Zipper Pouches
                </h4>
                <p className="text-[11px] text-sand-400 mt-1">
                  Triple-layer foil with front zipper and one-way degassing valve guarantees maximum shelf freshness.
                </p>
              </div>

              <div className="p-4 bg-onyx-950/60 border border-white/5 rounded-sm">
                <Coffee className="w-4 h-4 text-gold-400 mb-2" />
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sand-100">
                  70:30 Golden Ratio
                </h4>
                <p className="text-[11px] text-sand-400 mt-1">
                  Carefully proportioned graded plantation coffee with roasted chicory for the thickest aromatic decoction.
                </p>
              </div>
            </div>

            {/* Locations Strip */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-sand-400 block mb-3">
                Operations & Dispatch Network
              </span>
              <div className="space-y-2">
                {locations.map(loc => (
                  <div
                    key={loc.name}
                    className="flex items-center justify-between text-xs font-mono text-sand-300 py-1.5 border-b border-white/5"
                  >
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-gold-400/80 shrink-0" />
                      <span className="font-semibold text-sand-200">{loc.name}</span>
                    </div>
                    <span className="text-[10px] text-sand-400 text-right truncate max-w-[200px]">{loc.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <a
              href="https://surprisecoffee.shiprocket.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gold-400 hover:text-gold-300"
            >
              <Truck className="w-4 h-4" />
              <span>Track Your Order on Shiprocket</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://wa.me/917829001007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
            >
              <Phone className="w-4 h-4" />
              <span>Contact Hassan Roastery HQ</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
