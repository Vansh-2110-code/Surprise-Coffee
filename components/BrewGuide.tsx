'use client';

import React, { useState, useEffect, useRef } from 'react';
import { BREW_METHODS, BrewMethod } from '@/data/coffeeData';
import { Play, Pause, RotateCcw, Clock, Droplet, Sparkles, Scale, Thermometer, Coffee, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const BrewGuide: React.FC = () => {
  const [activeMethodId, setActiveMethodId] = useState<string>('south-indian-filter');
  const activeMethod = BREW_METHODS.find(m => m.id === activeMethodId) || BREW_METHODS[0];

  // Ratio Calculator State
  const [coffeeGrams, setCoffeeGrams] = useState<number>(activeMethod.defaultCoffeeGrams);

  // Sync default dose when changing method
  useEffect(() => {
    setCoffeeGrams(activeMethod.defaultCoffeeGrams);
    setTimerSeconds(0);
    setIsRunning(false);
  }, [activeMethodId]);

  const waterTotalGrams = Math.round(coffeeGrams * activeMethod.ratio);
  const decoctionYield = Math.round(coffeeGrams * 3.5);
  const milkNeeded = Math.round(decoctionYield * 3.5);

  // Interactive Stopwatch Timer State
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setTimerSeconds(0);
  };

  // Determine active step based on timer
  const getActiveStepIndex = () => {
    for (let i = activeMethod.steps.length - 1; i >= 0; i--) {
      if (timerSeconds >= activeMethod.steps[i].timeSeconds) {
        return i;
      }
    }
    return 0;
  };

  const currentStepIndex = getActiveStepIndex();

  return (
    <section id="brew-guide" className="py-24 sm:py-32 bg-onyx-950 text-sand-50 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400 block mb-2">
              05 &bull; Brewing Science + Art = Ultimate Coffee
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif uppercase tracking-tight text-sand-50">
              The Authentic <br />
              <span className="editorial-italic font-normal text-gold-400 lowercase">kaapi</span> Brewing Guide
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md text-sm text-sand-400 font-light leading-relaxed">
            &ldquo;For brewing coffee ideal temperature of water is 92°C to 94°C. Boil water for 2 mins, count 1 to 10, pour, and sip to Refresh Your Senses.&rdquo;
          </p>
        </div>

        {/* Method Selector Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-10">
          {BREW_METHODS.map(method => (
            <button
              key={method.id}
              onClick={() => setActiveMethodId(method.id)}
              className={`px-5 py-3 text-xs sm:text-sm font-mono uppercase tracking-wider rounded-sm transition-all duration-300 flex items-center space-x-2 ${
                activeMethodId === method.id
                  ? 'bg-gold-500 text-onyx-950 font-bold shadow-lg'
                  : 'bg-onyx-900 text-sand-400 hover:text-sand-100 hover:bg-onyx-800 border border-white/5'
              }`}
            >
              <Coffee className="w-4 h-4" />
              <span>{method.name}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Calculator & Timer Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Ratio Calculator & Equipment */}
          <div className="lg:col-span-5 space-y-6">
            {/* Interactive Calculator Card */}
            <div className="p-6 sm:p-8 bg-onyx-900/90 border border-gold-500/20 rounded-sm backdrop-blur-sm shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400">
                  {activeMethod.id === 'south-indian-filter' ? 'Kaapi Decoction Calculator' : 'Brew Ratio Calculator'}
                </span>
                <span className="text-xs font-mono text-sand-400">
                  Ratio: 1 : {activeMethod.ratio}
                </span>
              </div>

              {/* Coffee Dose Slider */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-baseline font-mono">
                  <label className="text-xs text-sand-300 uppercase tracking-wider">
                    Coffee Powder:
                  </label>
                  <span className="text-xl font-bold text-gold-400">
                    {coffeeGrams}g <span className="text-xs text-sand-400 font-normal">({Math.round(coffeeGrams / 7)} tsps)</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={60}
                  step={2}
                  value={coffeeGrams}
                  onChange={e => setCoffeeGrams(Number(e.target.value))}
                  className="w-full h-1.5 bg-onyx-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
                />
              </div>

              {/* Calculated Outputs Grid */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-center font-mono">
                <div className="p-3.5 bg-onyx-950/80 border border-white/5 rounded-sm">
                  <span className="text-[10px] text-sand-400 uppercase block mb-0.5">
                    Hot Water (92-94°C)
                  </span>
                  <span className="text-lg font-bold text-sand-100">
                    {waterTotalGrams}ml
                  </span>
                </div>

                {activeMethod.id === 'south-indian-filter' ? (
                  <div className="p-3.5 bg-onyx-950/80 border border-white/5 rounded-sm">
                    <span className="text-[10px] text-sand-400 uppercase block mb-0.5">
                      Hot Milk (1:4 Ratio)
                    </span>
                    <span className="text-lg font-bold text-gold-400">
                      {milkNeeded}ml
                    </span>
                  </div>
                ) : (
                  <div className="p-3.5 bg-onyx-950/80 border border-white/5 rounded-sm">
                    <span className="text-[10px] text-sand-400 uppercase block mb-0.5">
                      Target Brew Yield
                    </span>
                    <span className="text-lg font-bold text-sand-100">
                      {Math.round(waterTotalGrams * 0.88)}ml
                    </span>
                  </div>
                )}
              </div>

              {/* Recipe Attributes */}
              <div className="mt-6 pt-4 border-t border-white/10 space-y-2.5 text-xs font-mono">
                <div className="flex justify-between text-sand-300">
                  <span className="text-sand-500">Grind Size:</span>
                  <span className="text-right text-gold-300">{activeMethod.grindSize}</span>
                </div>
                <div className="flex justify-between text-sand-300">
                  <span className="text-sand-500">Water Temperature:</span>
                  <span className="text-right">{activeMethod.waterTemp}</span>
                </div>
                <div className="flex justify-between text-sand-300">
                  <span className="text-sand-500">Extraction Time:</span>
                  <span className="text-right font-bold text-gold-400">{activeMethod.totalTime}</span>
                </div>
              </div>
            </div>

            {/* Equipment Checklist */}
            <div className="p-6 bg-onyx-900/60 border border-white/10 rounded-sm">
              <span className="text-[11px] font-mono uppercase tracking-widest text-gold-400 block mb-3">
                Recommended Equipment
              </span>
              <ul className="space-y-2 text-xs font-mono text-sand-300">
                {activeMethod.equipment.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-gold-400 shrink-0">&bull;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Step-by-Step Guide & Interactive Pour Timer */}
          <div className="lg:col-span-7 space-y-6">
            {/* Interactive Stopwatch Bar */}
            <div className="p-6 bg-onyx-900/90 border border-white/15 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="text-3xl sm:text-4xl font-mono font-bold text-gold-400 tracking-wider">
                  {formatTimer(timerSeconds)}
                </div>
                <span className="text-xs font-mono text-sand-400 uppercase tracking-widest">
                  Live Extraction Timer
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`px-5 py-2.5 rounded-sm font-mono text-xs uppercase tracking-wider font-bold transition-colors flex items-center space-x-1.5 ${
                    isRunning
                      ? 'bg-amber-600 hover:bg-amber-500 text-sand-50'
                      : 'bg-gold-500 hover:bg-gold-400 text-onyx-950'
                  }`}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Start Timer</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleResetTimer}
                  className="p-2.5 text-sand-400 hover:text-sand-50 hover:bg-white/10 rounded-sm transition-colors"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Step-by-Step Stage Progression */}
            <div className="space-y-4">
              {activeMethod.steps.map((step, idx) => {
                const isActive = idx === currentStepIndex && isRunning;
                const isPast = timerSeconds > step.timeSeconds && !isActive && isRunning;

                return (
                  <motion.div
                    key={idx}
                    layout
                    className={`p-6 rounded-sm border transition-all duration-300 flex flex-col sm:flex-row gap-5 items-start ${
                      isActive
                        ? 'bg-onyx-850 border-gold-400 shadow-xl'
                        : isPast
                        ? 'bg-onyx-950/60 border-white/5 opacity-70'
                        : 'bg-onyx-900/60 border-white/10'
                    }`}
                  >
                    {/* Optional Authentic Step Illustration */}
                    {activeMethod.stepImages && activeMethod.stepImages[idx] && (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-onyx-950 p-2 rounded-sm border border-white/10 flex items-center justify-center shrink-0">
                        <img
                          src={activeMethod.stepImages[idx]}
                          alt={step.stage}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <h4 className="text-base sm:text-lg font-serif text-sand-50 flex items-center space-x-2">
                          <span className="text-xs font-mono text-gold-400 font-bold mr-1">
                            0{idx + 1}.
                          </span>
                          <span>{step.stage}</span>
                        </h4>

                        <span className="text-xs font-mono text-sand-400 px-2 py-0.5 bg-onyx-950 border border-white/10 rounded">
                          {step.time}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-sand-300 font-light leading-relaxed mt-2">
                        {step.instruction}
                      </p>

                      <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-sand-400">
                        <span>Target: {step.waterTarget}</span>
                        {isActive && (
                          <span className="text-gold-400 font-bold animate-pulse">
                            &bull; Actively Brewing
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
