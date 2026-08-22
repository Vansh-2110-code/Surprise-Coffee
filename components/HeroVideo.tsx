'use client';

import React, { useState } from 'react';
import { useVideoInView } from '@/hooks/useVideoInView';
import { ArrowDown, Flame, Compass, Play, Pause, Phone, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useVideoContext } from '@/context/VideoContext';

export const HeroVideo: React.FC = () => {
  const videoRef = useVideoInView({ threshold: 0.1 });
  const [videoLoaded, setVideoLoaded] = useState(false);
  const { isAmbientPaused, toggleAmbientVideos } = useVideoContext();

  const heroVideoSrc = 'https://videos.pexels.com/video-files/3015514/3015514-hd_1920_1080_24fps.mp4';
  const heroPoster = 'https://surprisecoffee.in/wp-content/uploads/2021/10/WhatsApp-Image-2021-10-23-at-1.17.48-PM.jpeg';

  return (
    <section className="relative w-full h-screen min-h-[720px] flex items-center justify-center overflow-hidden bg-onyx-950">
      {/* Background Video Container */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        {/* Fallback Poster Image */}
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ backgroundImage: `url(${heroPoster})` }}
        />

        {/* Ambient Video Element */}
        <video
          ref={videoRef}
          src={heroVideoSrc}
          poster={heroPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
          className="w-full h-full object-cover scale-105"
        />

        {/* Dark Editorial Scrims and Vignette */}
        <div className="absolute inset-0 bg-black/55 z-10" />
        <div className="absolute inset-0 video-vignette z-10" />
        <div className="absolute inset-0 video-scrim-bottom z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center pt-20 sm:pt-24">
        {/* Live Roastery Telemetry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full border border-gold-500/30 bg-onyx-950/80 backdrop-blur-md mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.22em] uppercase text-sand-200">
            Hassan Roasting HQ • Western Ghats Single Estates • Fresh Roasted
          </span>
        </motion.div>

        {/* Editorial Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="editorial-title text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-sand-50 uppercase max-w-5xl tracking-tight leading-[1.04]"
        >
          Refresh Your Senses <br />
          <span className="editorial-italic lowercase font-normal text-gold-400">with</span>{' '}
          Surprise Coffee
        </motion.h1>

        {/* Subtitle Manifesto */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-6 max-w-3xl text-sm sm:text-base md:text-lg text-sand-300 font-light tracking-wide leading-relaxed font-sans"
        >
          &ldquo;There is one language that everyone can feel and taste, that&apos;s Coffee.&rdquo; Continuing the legendary Karnataka Kaapi heritage with master-roasted 100% Arabicas, bold Robustas, and authentic South Indian 70:30 Filter Kaapi blends.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#products"
            className="w-full sm:w-auto px-8 py-4 bg-gold-500 text-onyx-950 text-xs uppercase font-mono tracking-widest font-bold hover:bg-gold-400 transition-all duration-300 shadow-xl flex items-center justify-center space-x-2 group rounded-sm"
          >
            <span>Explore Coffee Blends</span>
            <Flame className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform text-onyx-950" />
          </a>

          <a
            href="https://wa.me/917829001007?text=Hello%20Surprise%20Coffee!%20I%20would%20like%20to%20order%20coffee."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-onyx-900/90 text-sand-100 hover:text-emerald-300 text-xs uppercase font-mono tracking-widest font-semibold border border-emerald-500/40 hover:border-emerald-400 transition-all duration-300 backdrop-blur-md flex items-center justify-center space-x-2 rounded-sm"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Order via WhatsApp</span>
          </a>

          <a
            href="#brew-guide"
            className="w-full sm:w-auto px-6 py-4 bg-transparent text-sand-300 hover:text-sand-50 text-xs uppercase font-mono tracking-widest transition-colors flex items-center justify-center space-x-2"
          >
            <Compass className="w-3.5 h-3.5 text-gold-400" />
            <span>Brewing Guide</span>
          </a>
        </motion.div>

        {/* Feature Highlights Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 hidden md:flex items-center gap-6 pt-6 border-t border-white/10 text-xs font-mono text-sand-300"
        >
          <div className="flex items-center space-x-2">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>100% Graded Shade-Grown Beans</span>
          </div>
          <span className="text-white/20">•</span>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
            <span>Triple-Layer Aroma Freshness Zipper</span>
          </div>
          <span className="text-white/20">•</span>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-gold-400">70:30</span>
            <span>Golden South Indian Kaapi Ratio</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center space-y-2 text-sand-400/80">
        <span className="text-[9px] font-mono uppercase tracking-[0.3em]">Scroll Down</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce text-gold-400" />
      </div>
    </section>
  );
};
