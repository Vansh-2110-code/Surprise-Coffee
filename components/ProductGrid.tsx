'use client';

import React, { useState, useMemo } from 'react';
import { PRODUCTS, Product } from '@/data/coffeeData';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { Sparkles, ArrowUpDown, Coffee, Award, PackageCheck } from 'lucide-react';

export const ProductGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'score-desc' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = [
    { id: 'all', label: 'All Curations' },
    { id: 'special-blends', label: 'Special Blends (Bird Series)' },
    { id: 'filter-coffee', label: 'Filter Coffee (70:30)' },
    { id: 'combo', label: 'Value Combos' },
    { id: 'reserve', label: '1 Kg Bulk Heritage' },
  ];

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === activeCategory);
    }

    switch (sortBy) {
      case 'score-desc':
        list.sort((a, b) => b.cuppingScore - a.cuppingScore);
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        // featured default order
        break;
    }

    return list;
  }, [activeCategory, sortBy]);

  return (
    <section id="products" className="py-24 sm:py-32 bg-onyx-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-400 block mb-2">
              02 &bull; Authentic Karnataka Harvest & Blends
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif uppercase tracking-tight text-sand-50">
              The Artisan <br />
              <span className="editorial-italic font-normal text-gold-400 lowercase">coffee</span> Collection
            </h2>
          </div>

          <div className="mt-4 md:mt-0 flex items-center space-x-2 text-xs font-mono text-sand-400">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Freshly Roasted & Packed in Hassan, Karnataka</span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-white/5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gold-500 text-onyx-950 font-bold shadow-md'
                    : 'bg-onyx-900 text-sand-300 hover:text-sand-50 hover:bg-onyx-800 border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center space-x-2 self-end sm:self-auto">
            <ArrowUpDown className="w-3.5 h-3.5 text-sand-400" />
            <span className="text-[11px] font-mono uppercase tracking-wider text-sand-400">
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="bg-onyx-900 border border-white/10 text-xs font-mono text-sand-200 py-1.5 px-3 rounded focus:outline-none focus:border-gold-500"
            >
              <option value="featured">Featured Curations</option>
              <option value="score-desc">Highest Cupping Score (SCA)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={prod => setSelectedProduct(prod)}
            />
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
};
