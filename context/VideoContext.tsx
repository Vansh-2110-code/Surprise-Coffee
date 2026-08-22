'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface VideoContextType {
  isAmbientPaused: boolean;
  toggleAmbientVideos: () => void;
  reduceMotion: boolean;
  toggleReduceMotion: () => void;
}

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export const VideoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAmbientPaused, setIsAmbientPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    // Check system prefers-reduced-motion
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mediaQuery.matches) {
        setReduceMotion(true);
        setIsAmbientPaused(true);
      }
    }
  }, []);

  const toggleAmbientVideos = () => {
    setIsAmbientPaused(prev => !prev);
  };

  const toggleReduceMotion = () => {
    setReduceMotion(prev => {
      const next = !prev;
      if (next) setIsAmbientPaused(true);
      return next;
    });
  };

  return (
    <VideoContext.Provider
      value={{
        isAmbientPaused,
        toggleAmbientVideos,
        reduceMotion,
        toggleReduceMotion,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
};

export const useVideoContext = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideoContext must be used within a VideoProvider');
  }
  return context;
};
