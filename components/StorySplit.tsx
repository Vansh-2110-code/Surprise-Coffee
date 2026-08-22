'use client';

import React from 'react';
import { TRANSPARENCY_METRICS } from '@/data/coffeeData';
import { useVideoInView } from '@/hooks/useVideoInView';
import { ShieldCheck, Sun, Award, Globe2, Sparkles, Feather, HeartHandshake, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

const MicroVideoCard: React.FC<{
  videoSrc: string;
  poster: string;
  category: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
}> = ({ videoSrc, poster, category, title, description, metric, metricLabel }) => {
  const videoRef = useVideoInView({ threshold: 0.15 });

  return (
    <div className="relative group overflow-hidden bg-onyx-900 border border-white/10 rounded-sm hover:border-gold-500/40 transition-all duration-500 mb-8 shadow-xl">
      {/* 16:9 Video Canvas */}
      <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx-900 via-onyx-900/40 to-transparent" />
        
        <div className="absolute top-4 left-4 px-2.5 py-1 bg-onyx-950/80 backdrop-blur-md border border-white/10 rounded text-[10px] font-mono uppercase tracking-widest text-gold-400">
          {category}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-8 relative -mt-12 z-10">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="text-2xl sm:text-3xl font-serif text-sand-50 group-hover:text-gold-300 transition-colors">
            {title}
          </h3>
          <div className="text-right">
            <span className="block text-xl sm:text-2xl font-mono font-bold text-gold-400">
              {metric}
            </span>
            <span className="block text-[10px] font-mono uppercase tracking-wider text-sand-400">
              {metricLabel}
            </span>
          </div>
        </div>

        <p className="text-sm text-sand-300 font-light leading-relaxed mt-3">
          {description}
        </p>
      </div>
    </div>
  );
};

export const StorySplit: React.FC = () => {
  return (
    <section id="our-story" className="py-24 sm:py-32 bg-onyx-950 border-t border-b border-white/10 film-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section Header */}
        <div className="mb-16 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400 block mb-2">
              01 &bull; Discover Our Heritage & Purpose
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif uppercase tracking-tight text-sand-50">
              The Legend <br />
              <span className="editorial-italic font-normal text-gold-400 lowercase">of</span> Karnataka Kaapi
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md text-sm text-sand-400 font-light leading-relaxed">
            From the sacred 7 seeds of Baba Budan on Chandragiri hills to Kaapi Pudi Sakamma’s historic brewing revolution, coffee is in our blood.
          </p>
        </div>

        {/* Two Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column: Manifesto & Proof Metrics */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="bg-onyx-900/70 p-8 border border-gold-500/20 backdrop-blur-md rounded-sm shadow-xl">
              <span className="text-[11px] font-mono uppercase tracking-widest text-gold-400 block mb-4">
                The Surprise Coffee Creed
              </span>
              <p className="text-lg sm:text-xl font-serif text-sand-100 italic leading-relaxed">
                &ldquo;SURPRISE is Coffee & Coffee is SURPRISE! There is one language that everyone can feel and taste, that&apos;s Coffee. At Surprise, our endeavor is to deliver that subtle blend to quench the desire of every coffee lover.&rdquo;
              </p>
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-sand-400">
                <span>BNR Enterprises</span>
                <span>Hassan, Karnataka</span>
              </div>
            </div>

            {/* Core Proof Pillars */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 border border-white/5 bg-onyx-900/40 rounded-sm">
                <Feather className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-serif font-bold uppercase tracking-wider text-sand-100">
                    The Western Ghats Bird Series
                  </h4>
                  <p className="text-xs text-sand-400 mt-1 leading-relaxed">
                    Our special blends (Sunbird, Drongo, Bulbul, Woodpecker) celebrate the native avifauna sustaining shade-grown biodiversity.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 border border-white/5 bg-onyx-900/40 rounded-sm">
                <Coffee className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-serif font-bold uppercase tracking-wider text-sand-100">
                    Kaapi Pudi Sakamma Legacy
                  </h4>
                  <p className="text-xs text-sand-400 mt-1 leading-relaxed">
                    Honoring the pioneer who brought South Indian filter coffee into homes, blending graded plantation beans with roasted chicory.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 border border-white/5 bg-onyx-900/40 rounded-sm">
                <Sparkles className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-serif font-bold uppercase tracking-wider text-sand-100">
                    Aroma Gives Your Brain A Boost
                  </h4>
                  <p className="text-xs text-sand-400 mt-1 leading-relaxed">
                    Did you know? Just the aroma of brewing coffee triggers cognitive alertness, enhances mood, and refreshes the senses instantly.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-onyx-900/60 border border-white/10 rounded-sm text-center">
                <span className="block text-2xl font-mono font-bold text-gold-400">
                  {TRANSPARENCY_METRICS.coffeeChicoryRatio}
                </span>
                <span className="text-[10px] font-mono text-sand-400 uppercase tracking-wider">
                  {TRANSPARENCY_METRICS.coffeeChicoryLabel}
                </span>
              </div>

              <div className="p-4 bg-onyx-900/60 border border-white/10 rounded-sm text-center">
                <span className="block text-2xl font-mono font-bold text-gold-400">
                  {TRANSPARENCY_METRICS.heritageYears}
                </span>
                <span className="text-[10px] font-mono text-sand-400 uppercase tracking-wider">
                  {TRANSPARENCY_METRICS.heritageLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Micro-Cards */}
          <div className="lg:col-span-7">
            <MicroVideoCard
              videoSrc="https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4"
              poster="https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-23-at-1.17.48-PM.jpeg"
              category="The 17th Century Origin"
              title="Baba Budan & The 7 Sacred Seeds"
              description="Legend recounts how Baba Budan brought seven coffee seeds from Yemen, planting them on the mist-draped Chandragiri hills of Chikmagalur. That daring journey gave birth to India's glorious coffee story."
              metric="1670 AD"
              metricLabel="First Seeds Planted in India"
            />

            <MicroVideoCard
              videoSrc="https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4"
              poster="https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-11-at-11.47.43-AM.jpeg"
              category="Special Blends Collection"
              title="The Western Ghats Bird Series"
              description="From the 100% Arabica floral hazelnut Olive Backed Sunbird to the honey-sweet Greater Racket-Tailed Drongo and bold Flame Baked Woodpecker, each blend is roasted in small batches to capture peak aroma."
              metric="4 Artisan"
              metricLabel="Signature Avifauna Blends"
            />

            <MicroVideoCard
              videoSrc="https://videos.pexels.com/video-files/2675510/2675510-hd_1920_1080_24fps.mp4"
              poster="https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-11-at-11.38.57-AM.jpeg"
              category="Packaging Innovation"
              title="Flat-Bottom Freshness Zipper Pouches"
              description="Our specialized pouches feature front zippers and one-way degassing valves. They prevent oxidation, allow effortless resealing, and preserve the volatile essential oils that give Surprise Coffee its enchanting aroma."
              metric="100%"
              metricLabel="Aroma Seal Guarantee"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
