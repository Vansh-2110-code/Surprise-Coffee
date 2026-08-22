'use client';

import React, { useState } from 'react';
import { useVideoContext } from '@/context/VideoContext';
import { Video, VideoOff, EyeOff, Sliders, ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MotionControls: React.FC = () => {
  const { isAmbientPaused, toggleAmbientVideos, reduceMotion, toggleReduceMotion } = useVideoContext();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <div className="relative">
        {/* Toggle Panel Button */}
        <button
          onClick={() => setIsOpen(prev => !prev)}
          className="flex items-center space-x-2 px-3.5 py-2 bg-onyx-950/80 hover:bg-onyx-900 border border-white/15 text-sand-300 hover:text-sand-50 rounded-full backdrop-blur-md shadow-2xl transition-colors text-xs font-mono"
          aria-label="Motion & Performance Settings"
        >
          {isAmbientPaused || reduceMotion ? (
            <VideoOff className="w-3.5 h-3.5 text-amber-400" />
          ) : (
            <Video className="w-3.5 h-3.5 text-gold-400" />
          )}
          <span className="hidden sm:inline">Motion Settings</span>
          {isOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>

        {/* Settings Popover */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-12 left-0 w-64 p-4 bg-onyx-900 border border-white/15 rounded-md shadow-2xl space-y-3 z-50 text-sand-50 backdrop-blur-lg"
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400 border-b border-white/10 pb-1.5">
                Playback & Motion Controls
              </div>

              {/* Pause Ambient Video Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-serif block font-bold">Ambient Video Streams</span>
                  <span className="text-[10px] font-mono text-sand-400">
                    {isAmbientPaused ? 'Paused' : 'Playing HD Looping Video'}
                  </span>
                </div>
                <button
                  onClick={toggleAmbientVideos}
                  className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors ${
                    isAmbientPaused ? 'bg-onyx-700' : 'bg-gold-500'
                  }`}
                  aria-label="Toggle Ambient Video Streams"
                >
                  <div
                    className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                      isAmbientPaused ? 'translate-x-0' : 'translate-x-5'
                    }`}
                  />
                </button>
              </div>

              {/* Reduce Motion Toggle */}
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <div>
                  <span className="text-xs font-serif block font-bold">Reduce Motion</span>
                  <span className="text-[10px] font-mono text-sand-400">
                    {reduceMotion ? 'Animations Minimized' : 'Smooth Parallax'}
                  </span>
                </div>
                <button
                  onClick={toggleReduceMotion}
                  className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors ${
                    reduceMotion ? 'bg-gold-500' : 'bg-onyx-700'
                  }`}
                  aria-label="Toggle Reduce Motion"
                >
                  <div
                    className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                      reduceMotion ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
