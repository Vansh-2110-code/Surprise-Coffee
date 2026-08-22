'use client';

import React, { useState, useEffect } from 'react';
import { PRODUCTS, Product } from '@/data/coffeeData';
import { useCart } from '@/context/CartContext';
import { Search, X, Flame, ArrowRight, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const { formatPrice, addToCart } = useCart();
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener for Cmd/Ctrl+K and Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle or open handled by parent
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = query.trim() === ''
    ? PRODUCTS.slice(0, 4) // default suggestions
    : PRODUCTS.filter(p => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.process.toLowerCase().includes(q) ||
          p.tastingNotes.some(n => n.toLowerCase().includes(q))
        );
      });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:p-12 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-onyx-900 border border-white/15 rounded-sm shadow-2xl overflow-hidden z-10 text-sand-50"
        >
          {/* Input Box */}
          <div className="p-4 sm:p-5 border-b border-white/10 flex items-center space-x-3 bg-onyx-950">
            <Search className="w-5 h-5 text-gold-400 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search by variety, note (e.g. Jasmine, Peach), origin, or roast..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm sm:text-base font-mono text-sand-50 placeholder-sand-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-sand-400 hover:text-sand-100 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="text-xs font-mono uppercase tracking-wider text-sand-400 hover:text-sand-100 px-2 py-1 bg-onyx-800 rounded"
            >
              ESC
            </button>
          </div>

          {/* Results List */}
          <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto divide-y divide-white/5">
            <div className="text-[10px] font-mono uppercase tracking-widest text-sand-400 mb-3">
              {query.trim() === '' ? 'Curated Suggestions' : `${results.length} Micro-Lots Found`}
            </div>

            {results.length === 0 ? (
              <div className="py-12 text-center text-sand-400 text-xs font-mono">
                No matching lots found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              results.map(product => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="py-3 flex items-center justify-between group hover:bg-white/5 px-2 rounded cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-14 object-cover rounded bg-onyx-950 border border-white/10 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-serif font-bold text-sand-50 group-hover:text-gold-300 transition-colors truncate">
                        {product.name}
                      </div>
                      <div className="text-xs font-mono text-sand-400 truncate">
                        {product.country} &bull; {product.process}
                      </div>
                      <div className="flex gap-1 mt-1">
                        {product.tastingNotes.slice(0, 2).map((n, i) => (
                          <span
                            key={i}
                            className="text-[9px] font-sans text-gold-400 bg-onyx-950 px-1.5 py-0.5 rounded"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 ml-4 flex items-center space-x-3">
                    <span className="text-xs font-mono font-bold text-sand-100">
                      {formatPrice(product.price)}
                    </span>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        addToCart(product, 'Traditional Filter Grind', 'Standard Pack', 1);
                      }}
                      className="p-1.5 bg-gold-500 text-onyx-950 hover:bg-gold-400 rounded transition-colors"
                      title="Quick Add to Cart"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
