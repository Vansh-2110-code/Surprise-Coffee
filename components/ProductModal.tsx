'use client';

import React, { useState } from 'react';
import { Product } from '@/data/coffeeData';
import { useCart, GrindOption, BagOption } from '@/context/CartContext';
import { X, Check, ShoppingBag, ShieldCheck, Flame, Layers, Info, Phone, Sparkles, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const GRIND_OPTIONS: GrindOption[] = [
  'Traditional Filter Grind',
  'Fine (Filter / Espresso / Moka)',
  'Medium (Drip / Siphon / Aeropress)',
  'Coarse (French Press / Cold Brew)',
  'Whole Bean',
];

const BAG_OPTIONS: { option: BagOption; label: string; sub: string }[] = [
  { option: 'Standard Pack', label: 'Single Pack', sub: 'Standard Size' },
  { option: 'Twin Pack (-5%)', label: 'Twin Pack (2x)', sub: 'Save 5%' },
  { option: 'Family Value Pack (-10%)', label: 'Family Pack (3x)', sub: 'Save 10%' },
];

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, formatPrice } = useCart();
  const [selectedGrind, setSelectedGrind] = useState<GrindOption>('Traditional Filter Grind');
  const [selectedOption, setSelectedOption] = useState<BagOption>('Standard Pack');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'flavor' | 'brewing'>('details');

  const calculateMultiplier = (option: BagOption): number => {
    switch (option) {
      case 'Twin Pack (-5%)':
        return 2.0 * 0.95;
      case 'Family Value Pack (-10%)':
        return 3.0 * 0.90;
      default:
        return 1.0;
    }
  };

  const currentPrice = Math.round(product.price * calculateMultiplier(selectedOption));

  const handleAdd = () => {
    addToCart(product, selectedGrind, selectedOption, quantity);
    onClose();
  };

  const handleWhatsAppOrder = () => {
    const text = `Hello Surprise Coffee! ☕ I would like to order:\n- *${product.name}* (${product.weight})\n- Option: ${selectedOption}\n- Grind: ${selectedGrind}\n- Qty: ${quantity}\n- Total: ₹${currentPrice * quantity}\n\nPlease share delivery confirmation!`;
    window.open(`https://wa.me/917829001007?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-onyx-900 border border-gold-500/30 rounded-sm shadow-2xl overflow-hidden z-10 my-auto text-sand-50 max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-onyx-950/80 hover:bg-onyx-800 text-sand-300 hover:text-sand-50 rounded-full border border-white/10 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
            {/* Left Media Column */}
            <div className="md:col-span-5 relative bg-onyx-950 p-6 flex flex-col items-center justify-center min-h-[300px] md:min-h-full border-r border-white/10">
              <img
                src={product.image}
                alt={product.name}
                className="w-full max-h-[320px] object-contain drop-shadow-2xl"
              />

              <div className="w-full mt-6 p-4 bg-onyx-900/90 backdrop-blur-md border border-white/10 rounded-sm">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gold-400 font-bold uppercase tracking-wider">
                    {product.weight}
                  </span>
                  <span className="text-sand-200">{product.blendRatio}</span>
                </div>
                <div className="text-[11px] font-mono text-sand-400 mt-1">
                  Origin: {product.origin}
                </div>
              </div>
            </div>

            {/* Right Details Column */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                {/* Header */}
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-gold-400 mb-1">
                  {product.origin}
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif text-sand-50">
                  {product.name}
                </h2>
                <p className="text-xs font-mono text-sand-400 mt-1">
                  {product.subtitle} &bull; {product.process}
                </p>

                {/* Tabs */}
                <div className="flex border-b border-white/10 mt-5 text-xs font-mono uppercase tracking-wider space-x-6">
                  <button
                    onClick={() => setActiveTab('details')}
                    className={`pb-2 transition-colors relative ${
                      activeTab === 'details' ? 'text-gold-400 font-bold' : 'text-sand-400 hover:text-sand-200'
                    }`}
                  >
                    Blend Details
                    {activeTab === 'details' && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-400" />
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('flavor')}
                    className={`pb-2 transition-colors relative ${
                      activeTab === 'flavor' ? 'text-gold-400 font-bold' : 'text-sand-400 hover:text-sand-200'
                    }`}
                  >
                    Flavor Profile
                    {activeTab === 'flavor' && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-400" />
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('brewing')}
                    className={`pb-2 transition-colors relative ${
                      activeTab === 'brewing' ? 'text-gold-400 font-bold' : 'text-sand-400 hover:text-sand-200'
                    }`}
                  >
                    Brew Suitability
                    {activeTab === 'brewing' && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-400" />
                    )}
                  </button>
                </div>

                {/* Tab Content */}
                <div className="mt-4 text-xs font-sans text-sand-300 leading-relaxed min-h-[140px]">
                  {activeTab === 'details' && (
                    <div className="space-y-3">
                      <p>{product.description}</p>
                      <p className="text-sand-400 font-light italic">{product.story}</p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {product.tastingNotes.map((note, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-onyx-800 border border-white/10 text-gold-300 font-mono text-[11px] rounded-sm"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'flavor' && (
                    <div className="space-y-2.5">
                      {Object.entries(product.flavorProfile).map(([key, val]) => (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between font-mono text-[10px] uppercase text-sand-400">
                            <span>{key}</span>
                            <span>{val}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-onyx-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gold-400 rounded-full transition-all duration-500"
                              style={{ width: `${val}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'brewing' && (
                    <div className="space-y-3 font-mono text-[11px]">
                      {product.suitableFor ? (
                        <>
                          <div className="p-2.5 bg-onyx-950/60 border border-white/5 rounded-sm">
                            <span className="text-gold-400 font-bold uppercase block mb-0.5">Fine Grind</span>
                            <span className="text-sand-300">{product.suitableFor.fine}</span>
                          </div>
                          <div className="p-2.5 bg-onyx-950/60 border border-white/5 rounded-sm">
                            <span className="text-gold-400 font-bold uppercase block mb-0.5">Medium Grind</span>
                            <span className="text-sand-300">{product.suitableFor.medium}</span>
                          </div>
                          <div className="p-2.5 bg-onyx-950/60 border border-white/5 rounded-sm">
                            <span className="text-gold-400 font-bold uppercase block mb-0.5">Coarse Grind</span>
                            <span className="text-sand-300">{product.suitableFor.coarse}</span>
                          </div>
                        </>
                      ) : (
                        <p className="text-sand-400">
                          Recommended for traditional South Indian Stainless Steel & Brass Decoction Filters, Moka Pot, and Aeropress.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Configuration Options */}
                <div className="mt-6 space-y-4 pt-4 border-t border-white/10">
                  {/* Bag Size / Pack Option */}
                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-sand-400 block mb-2">
                      Select Pack Quantity
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {BAG_OPTIONS.map(opt => (
                        <button
                          key={opt.option}
                          onClick={() => setSelectedOption(opt.option)}
                          className={`p-2 rounded text-left border transition-all ${
                            selectedOption === opt.option
                              ? 'bg-gold-500/20 border-gold-400 text-sand-50'
                              : 'bg-onyx-800 border-white/10 text-sand-400 hover:border-white/20'
                          }`}
                        >
                          <span className="text-xs font-mono font-bold block">{opt.label}</span>
                          <span className="text-[10px] font-mono text-gold-400">{opt.sub}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grind Selection */}
                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-sand-400 block mb-2">
                      Grind Size
                    </label>
                    <select
                      value={selectedGrind}
                      onChange={e => setSelectedGrind(e.target.value as GrindOption)}
                      className="w-full bg-onyx-800 border border-white/10 text-sand-200 text-xs font-mono py-2 px-3 rounded focus:outline-none focus:border-gold-500"
                    >
                      {GRIND_OPTIONS.map(grind => (
                        <option key={grind} value={grind}>
                          {grind}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Bottom Actions Bar */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-2xl font-mono font-bold text-gold-400">
                    {formatPrice(currentPrice * quantity)}
                  </span>
                  <span className="text-[10px] font-mono text-sand-400 block -mt-1">
                    {quantity > 1 ? `${quantity} x ${formatPrice(currentPrice)}` : selectedOption}
                  </span>
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  {/* Quantity Counter */}
                  <div className="flex items-center border border-white/10 bg-onyx-800 rounded">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-2.5 py-2 text-sand-400 hover:text-sand-50 font-mono text-xs"
                    >
                      -
                    </button>
                    <span className="px-2 text-xs font-mono text-sand-100 font-bold">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-2.5 py-2 text-sand-400 hover:text-sand-50 font-mono text-xs"
                    >
                      +
                    </button>
                  </div>

                  {/* WhatsApp Direct Order CTA */}
                  <button
                    onClick={handleWhatsAppOrder}
                    className="p-2.5 bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 rounded transition-colors"
                    title="Order via WhatsApp"
                    aria-label="Order via WhatsApp"
                  >
                    <Phone className="w-4 h-4" />
                  </button>

                  {/* Add to Cart CTA */}
                  <button
                    onClick={handleAdd}
                    className="flex-1 sm:flex-initial px-6 py-2.5 bg-gold-500 hover:bg-gold-400 text-onyx-950 font-mono font-bold uppercase tracking-wider text-xs rounded transition-colors flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
