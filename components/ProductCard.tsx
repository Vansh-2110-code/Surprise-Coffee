'use client';

import React, { useState, useRef } from 'react';
import { Product } from '@/data/coffeeData';
import { useCart, GrindOption, BagOption } from '@/context/CartContext';
import { useVideoContext } from '@/context/VideoContext';
import { Plus, Eye, Check, Sparkles, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, formatPrice } = useCart();
  const { isAmbientPaused, reduceMotion } = useVideoContext();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedGrind, setSelectedGrind] = useState<GrindOption>('Traditional Filter Grind');
  const [isAddedRecently, setIsAddedRecently] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current && !isAmbientPaused && !reduceMotion) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedGrind, 'Standard Pack', 1);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 2000);
  };

  const handleWhatsAppDirect = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `Hello Surprise Coffee! ☕ I would like to order: *${product.name}* (${product.weight}) - Price: ₹${product.price}. Please share payment and delivery details.`;
    window.open(`https://wa.me/917829001007?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div
      className="group relative bg-onyx-900 border border-white/10 hover:border-gold-500/60 transition-all duration-500 flex flex-col justify-between overflow-hidden rounded-sm cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-1"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onQuickView(product)}
    >
      {/* Top Media Container */}
      <div className="relative w-full aspect-square bg-onyx-950/80 p-4 flex items-center justify-center overflow-hidden">
        {/* Still Image */}
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-contain p-2 transition-all duration-500 group-hover:scale-105 ${
            isHovered && !isAmbientPaused && !reduceMotion ? 'opacity-20' : 'opacity-100'
          }`}
          loading="lazy"
        />

        {/* Hover Micro-Video */}
        <video
          ref={videoRef}
          src={product.videoPreview}
          loop
          muted
          playsInline
          preload="none"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 pointer-events-none ${
            isHovered && !isAmbientPaused && !reduceMotion ? 'opacity-70' : 'opacity-0'
          }`}
        />

        {/* Dark Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-onyx-900 via-transparent to-black/20 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          {product.badge ? (
            <span className="px-2.5 py-0.5 bg-onyx-950/90 backdrop-blur-md border border-gold-500/40 text-gold-400 text-[10px] font-mono uppercase tracking-widest rounded-sm">
              {product.badge}
            </span>
          ) : (
            <span className="px-2 py-0.5 bg-onyx-950/85 backdrop-blur-md border border-white/15 text-sand-300 text-[10px] font-mono tracking-wider rounded-sm">
              {product.blendRatio}
            </span>
          )}

          <span className="ml-auto px-2 py-0.5 bg-onyx-950/90 backdrop-blur-md border border-gold-500/30 text-gold-300 text-[10px] font-mono tracking-wider rounded-sm">
            {product.weight}
          </span>
        </div>

        {/* Quick View Hover Pill */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-onyx-950/95 backdrop-blur-md border border-gold-500/40 text-sand-100 text-[11px] font-mono uppercase tracking-wider rounded-full shadow-lg">
            <Eye className="w-3 h-3 text-gold-400" />
            <span>View Details</span>
          </span>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-5 flex flex-col flex-1 justify-between bg-onyx-900">
        <div>
          {/* Origin & Category */}
          <div className="flex items-center justify-between text-[11px] font-mono text-sand-400 uppercase tracking-wider mb-1">
            <span className="text-gold-400/90 font-medium truncate max-w-[190px]">
              {product.origin.split(',')[0]}
            </span>
            <span className="text-sand-400">{product.blendRatio}</span>
          </div>

          {/* Product Name */}
          <h3 className="text-lg sm:text-xl font-serif text-sand-50 group-hover:text-gold-300 transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Subtitle */}
          <p className="text-xs font-mono text-sand-400/90 mt-1 tracking-wide line-clamp-1">
            {product.subtitle}
          </p>

          {/* Tasting Notes Pills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.tastingNotes.slice(0, 3).map((note, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 bg-onyx-800 border border-white/5 text-sand-200 text-[10px] font-sans tracking-wide rounded-sm"
              >
                {note}
              </span>
            ))}
          </div>

          {/* Roast Level Meter */}
          <div className="mt-3.5 pt-2.5 border-t border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-sand-400">
              Roast
            </span>
            <div className="flex items-center space-x-1.5">
              {[1, 2, 3, 4, 5].map(level => (
                <span
                  key={level}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    level <= product.roastLevel
                      ? 'bg-gold-400 shadow-[0_0_6px_rgba(212,175,55,0.6)]'
                      : 'bg-onyx-700'
                  }`}
                />
              ))}
              <span className="text-[10px] font-mono text-sand-300 ml-1">
                {product.roastLevelName.split(' ')[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg sm:text-xl font-mono font-bold text-gold-400">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs font-mono text-sand-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono text-sand-400 block -mt-0.5">
              {product.weight}
            </span>
          </div>

          <div className="flex items-center space-x-1.5">
            {/* Quick WhatsApp button */}
            <button
              onClick={handleWhatsAppDirect}
              className="p-2 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-400 rounded-sm transition-colors"
              title="Order on WhatsApp"
              aria-label="Order on WhatsApp"
            >
              <Phone className="w-3.5 h-3.5" />
            </button>

            {/* Add to Cart button */}
            <button
              onClick={handleQuickAdd}
              className={`px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-sm transition-all duration-300 flex items-center space-x-1 shadow-md ${
                isAddedRecently
                  ? 'bg-emerald-600 text-sand-50'
                  : 'bg-gold-500 text-onyx-950 hover:bg-gold-400 hover:text-onyx-950'
              }`}
              aria-label={`Add ${product.name} to cart`}
            >
              {isAddedRecently ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
