'use client';

import React, { useState } from 'react';
import { ORIGIN_REGIONS, OriginRegion } from '@/data/coffeeData';
import { useVideoInView } from '@/hooks/useVideoInView';
import { Globe, Mountain, CloudRain, Calendar, DollarSign, Quote, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TransparencySection: React.FC = () => {
  const [activeRegionId, setActiveRegionId] = useState<string>('chikmagalur');
  const activeRegion = ORIGIN_REGIONS.find(r => r.id === activeRegionId) || ORIGIN_REGIONS[0];
  const videoRef = useVideoInView({ threshold: 0.15 });

  return (
    <section id="transparency" className="py-24 sm:py-32 bg-onyx-950 text-sand-50 relative film-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400 block mb-2">
              04 &bull; Terroir & Estate Sourcing
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif uppercase tracking-tight text-sand-50">
              The Western Ghats <br />
              <span className="editorial-italic font-normal text-gold-400 lowercase">origin &</span> Terroir Ledger
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md text-sm text-sand-400 font-light leading-relaxed">
            South of Karnataka comprises one of the world’s key biodiversity hotspots. We source graded shade-grown beans directly from Chikmagalur, Hassan, and Coorg estates.
          </p>
        </div>

        {/* Region Selector Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-4 mb-8 border-b border-white/10 pb-4">
          {ORIGIN_REGIONS.map(region => (
            <button
              key={region.id}
              onClick={() => setActiveRegionId(region.id)}
              className={`px-5 py-2.5 text-xs sm:text-sm font-mono uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center space-x-2 ${
                activeRegionId === region.id
                  ? 'bg-gold-500 text-onyx-950 font-bold shadow-lg'
                  : 'bg-onyx-900 text-sand-400 hover:text-sand-50 hover:bg-onyx-850 border border-white/5'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{region.country}</span>
            </button>
          ))}
        </div>

        {/* Region Content Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left Column: Landscape Ambient Video Frame */}
            <div className="lg:col-span-6 relative bg-black min-h-[380px] lg:min-h-[500px] rounded-sm overflow-hidden border border-white/10 group">
              <video
                ref={videoRef}
                src={activeRegion.heroVideo}
                poster={activeRegion.heroImage}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-onyx-950/30 to-transparent" />

              {/* Bottom Terroir Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-onyx-950/85 backdrop-blur-md border border-white/15 rounded-sm">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 block mb-1">
                  Terroir Telemetry &bull; {activeRegion.name}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-sand-50">
                  {activeRegion.region}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 pt-3 border-t border-white/10 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-sand-400 uppercase block">Elevation</span>
                    <span className="text-sand-100 font-bold">{activeRegion.elevation}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-sand-400 uppercase block">Rainfall</span>
                    <span className="text-sand-100 font-bold">{activeRegion.annualRainfall}</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-sand-400 uppercase block">Harvest</span>
                    <span className="text-sand-100 font-bold">{activeRegion.harvestSeason.split('(')[0]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Terroir Analysis & Direct Sourcing Details */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6 bg-onyx-900/80 p-6 sm:p-8 rounded-sm border border-white/10 backdrop-blur-sm">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-gold-400">
                    Estates & Heritage
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-sand-50 mt-1">
                    {activeRegion.name}
                  </h3>
                  <p className="mt-3 text-sm text-sand-300 font-light leading-relaxed">
                    {activeRegion.description}
                  </p>
                </div>

                {/* Key Varietals */}
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-sand-400 block mb-2">
                    Key Varietals Grown:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeRegion.keyVarietals.map(v => (
                      <span
                        key={v}
                        className="px-3 py-1 bg-onyx-800 border border-white/10 text-sand-200 text-xs font-mono rounded-sm"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Producer Direct Quote */}
                <div className="p-5 bg-onyx-950/70 border border-white/5 rounded-sm relative">
                  <Quote className="w-5 h-5 text-gold-500/40 absolute top-4 right-4" />
                  <p className="text-xs sm:text-sm font-serif italic text-sand-200 leading-relaxed">
                    &ldquo;{activeRegion.producerHighlight.quote}&rdquo;
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-gold-400 font-bold">
                      {activeRegion.producerHighlight.name}
                    </span>
                    <span className="text-sand-400">
                      {activeRegion.producerHighlight.farm}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Trade Verification Badge */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-mono text-sand-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Direct Estate Trade Verified</span>
                </div>

                <a
                  href="#products"
                  className="inline-flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors"
                >
                  <span>Explore Regional Blends</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
