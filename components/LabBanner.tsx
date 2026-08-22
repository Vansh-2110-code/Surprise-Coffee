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
    <section id="roastery" className="py-24 sm:py-32 bg-onyx-950 text-sand-50 border-t border-b border-white/10 relative film-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400 block mb-2">
              03 • Roasting Mastery & Packaging
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif uppercase tracking-tight text-sand-50">
              The Hassan <br />
              <span className="editorial-italic font-normal text-gold-400 lowercase">roasting</span> Campus
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md text-sm text-sand-400 font-light leading-relaxed">
            State-of-the-art in-house roasting and triple-layer flat-bottom zipper pouch packaging at Hassan Growth Centre, KIADB Industrial Area.
          </p>
        </div>

        {/* Aligned Grid Matching Other Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Landscape Ambient Video Showcase */}
          <div className="lg:col-span-6 relative bg-black min-h-[380px] lg:min-h-[500px] rounded-sm overflow-hidden border border-white/10 group shadow-xl">
            <video
              ref={videoRef}
              src={labVideoSrc}
              poster={labPoster}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 opacity-85 group-hover:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-onyx-950/30 to-transparent" />

            {/* Micro Telemetry Badge */}
            <div className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-onyx-950/85 backdrop-blur-md border border-gold-500/40 rounded-sm">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-400">
                BNR Enterprises • Hassan Industrial Facility
              </span>
            </div>

            {/* Bottom Overlay Info */}
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-onyx-950/85 backdrop-blur-md border border-white/10 rounded-sm">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gold-400 font-bold uppercase tracking-wider">
                  Plot No 1, 118, KIADB
                </span>
                <span className="text-sand-300">Hassan, Karnataka</span>
              </div>
              <p className="text-[11px] text-sand-400 mt-1 font-mono">
                Precision drum profiling & aroma-sealed degassing valve packaging
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Features */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 bg-onyx-900/80 p-6 sm:p-8 rounded-sm border border-white/10 backdrop-blur-sm shadow-xl">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400">
                  Precision Craftsmanship
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-sand-50 mt-1">
                  In-House Small-Batch Roasting
                </h3>
                <p className="mt-3 text-sm text-sand-300 font-light leading-relaxed">
                  At Surprise Coffee, our in-house master roasters carefully select graded Karnataka green beans, roasting them to their full sensory potential under precise thermal profiling. Later, the coffee is ground to specific micrometric grind sizes required for different brewing styles.
                </p>
              </div>

              {/* Feature Modules */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-onyx-950/60 border border-white/5 rounded-sm">
                  <ShieldCheck className="w-4 h-4 text-gold-400 mb-2" />
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sand-100">
                    Flat-Bottom Zipper Pouches
                  </h4>
                  <p className="text-[11px] text-sand-400 mt-1 leading-relaxed">
                    Triple-layer foil with front zipper and one-way degassing valve guarantees maximum shelf freshness.
                  </p>
                </div>

                <div className="p-4 bg-onyx-950/60 border border-white/5 rounded-sm">
                  <Coffee className="w-4 h-4 text-gold-400 mb-2" />
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sand-100">
                    70:30 Golden Ratio
                  </h4>
                  <p className="text-[11px] text-sand-400 mt-1 leading-relaxed">
                    Carefully proportioned graded plantation coffee with roasted chicory for the thickest aromatic decoction.
                  </p>
                </div>
              </div>

              {/* Operations & Dispatch Network */}
              <div className="pt-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sand-400 block mb-2">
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

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href="https://surprisecoffee.shiprocket.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gold-400 hover:text-gold-300 transition-colors"
              >
                <Truck className="w-4 h-4" />
                <span>Track Order (Shiprocket)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://wa.me/917829001007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Contact Hassan Roastery</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
