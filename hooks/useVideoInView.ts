'use client';

import { useEffect, useRef } from 'react';
import { useVideoContext } from '@/context/VideoContext';

interface UseVideoInViewOptions {
  threshold?: number;
  rootMargin?: string;
  autoplayWhenInView?: boolean;
}

export function useVideoInView(options: UseVideoInViewOptions = {}) {
  const { threshold = 0.2, rootMargin = '100px', autoplayWhenInView = true } = options;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { isAmbientPaused, reduceMotion } = useVideoContext();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isAmbientPaused || reduceMotion) {
      video.pause();
      return;
    }

    if (!('IntersectionObserver' in window)) {
      if (autoplayWhenInView) {
        video.play().catch(() => {});
      }
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (!isAmbientPaused && !reduceMotion && autoplayWhenInView) {
              const playPromise = video.play();
              if (playPromise !== undefined) {
                playPromise.catch(() => {
                  // Autoplay was prevented or aborted
                });
              }
            }
          } else {
            video.pause();
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [isAmbientPaused, reduceMotion, autoplayWhenInView, threshold, rootMargin]);

  return videoRef;
}
