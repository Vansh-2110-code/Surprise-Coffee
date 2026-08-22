'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, Tag, Sparkles, Check, Phone, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const CartDrawer: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    closeCart,
    subtotal,
    formatPrice,
    freeShippingThreshold,
    appliedDiscount,
    discountCode,
    applyDiscountCode,
    clearCart,
    getWhatsAppOrderUrl,
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const discountAmount = subtotal * appliedDiscount;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingCost = isFreeShipping || subtotal === 0 ? 0 : 50; // INR 50 shipping below ₹499
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode) return;
    const res = applyDiscountCode(inputCode);
    setPromoFeedback(res);
  };

  const handleWhatsAppCheckout = () => {
    const url = getWhatsAppOrderUrl();
    window.open(url, '_blank');
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#B8860B', '#FAF7F2', '#E07A5F', '#D4AF37'],
      });
      setTimeout(() => {
        clearCart();
        setOrderComplete(false);
        closeCart();
      }, 3500);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            {/* Slide-over Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="w-screen max-w-md bg-onyx-900 border-l border-white/10 text-sand-50 flex flex-col justify-between shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-onyx-950">
                <div className="flex items-center space-x-2.5">
                  <ShoppingBag className="w-5 h-5 text-gold-400" />
                  <span className="text-base font-serif uppercase tracking-wider font-bold">
                    Your Coffee Cart
                  </span>
                  <span className="text-xs font-mono text-sand-400">
                    ({items.reduce((acc, i) => acc + i.quantity, 0)})
                  </span>
                </div>

                <button
                  onClick={closeCart}
                  className="p-2 text-sand-400 hover:text-sand-50 rounded-full hover:bg-white/5 transition-colors"
                  aria-label="Close Shopping Cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Indicator */}
              <div className="px-6 py-3 bg-onyx-850 border-b border-white/5 text-xs font-mono">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sand-300">
                    {isFreeShipping ? (
                      <span className="text-emerald-400 font-bold flex items-center space-x-1">
                        <Truck className="w-3.5 h-3.5 mr-1 inline" />
                        <span>You unlocked Free Pan-India Shipping!</span>
                      </span>
                    ) : (
                      <span>
                        Add <strong className="text-gold-400">{formatPrice(amountToFreeShipping)}</strong> for Free Delivery
                      </span>
                    )}
                  </span>
                  <span className="text-sand-400">{Math.round(shippingProgress)}%</span>
                </div>
                <div className="w-full h-1.5 bg-onyx-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-400 rounded-full transition-all duration-500"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                    <ShoppingBag className="w-12 h-12 text-sand-600 stroke-[1.2]" />
                    <p className="text-sm font-serif text-sand-300">Your cart is empty</p>
                    <p className="text-xs text-sand-400 max-w-[240px]">
                      Discover our fresh Special Blends & traditional South Indian Filter Kaapi.
                    </p>
                    <button
                      onClick={closeCart}
                      className="px-6 py-2.5 bg-gold-500 hover:bg-gold-400 text-onyx-950 font-mono text-xs uppercase tracking-wider font-bold rounded-sm transition-colors"
                    >
                      Explore Coffee
                    </button>
                  </div>
                ) : (
                  items.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex space-x-4 p-4 bg-onyx-950 border border-white/5 rounded-sm"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-contain bg-onyx-900 rounded p-1"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-serif text-sand-100 font-bold leading-snug">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-sand-500 hover:text-red-400 transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="text-[11px] font-mono text-sand-400 mt-0.5 space-y-0.5">
                            <div>{item.grind}</div>
                            <div className="text-gold-400/90">{item.bagOption} • {item.product.weight}</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
                          {/* Quantity selector */}
                          <div className="flex items-center space-x-2 border border-white/10 bg-onyx-900 rounded px-2 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-sand-400 hover:text-sand-100"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-mono text-sand-200 min-w-[16px] text-center font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-sand-400 hover:text-sand-100"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Line total */}
                          <span className="text-sm font-mono font-bold text-gold-400">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Drawer Footer & Checkout Action */}
              {items.length > 0 && (
                <div className="p-6 bg-onyx-950 border-t border-white/10 space-y-4">
                  {/* Promo Code Form */}
                  <form onSubmit={handleApplyCode} className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        placeholder="Discount code (e.g. SURPRISE10)"
                        value={inputCode}
                        onChange={e => setInputCode(e.target.value)}
                        className="w-full bg-onyx-900 border border-white/10 px-3 py-2 text-xs font-mono text-sand-100 rounded focus:outline-none focus:border-gold-500 uppercase placeholder:normal-case placeholder-sand-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-onyx-800 hover:bg-onyx-700 text-xs font-mono uppercase text-sand-200 border border-white/10 rounded transition-colors font-semibold"
                    >
                      Apply
                    </button>
                  </form>

                  {promoFeedback && (
                    <p
                      className={`text-[11px] font-mono ${
                        promoFeedback.success ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {promoFeedback.message}
                    </p>
                  )}

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 text-xs font-mono text-sand-300 pt-2 border-t border-white/5">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>

                    {appliedDiscount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Discount ({discountCode}):</span>
                        <span>-{formatPrice(discountAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span>{isFreeShipping ? 'FREE' : formatPrice(shippingCost)}</span>
                    </div>

                    <div className="flex justify-between text-sm font-bold text-sand-50 pt-2 border-t border-white/10">
                      <span>Estimated Total:</span>
                      <span className="text-gold-400 text-base">{formatPrice(grandTotal)}</span>
                    </div>
                  </div>

                  {/* 1-Click WhatsApp Order CTA */}
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white font-mono font-bold uppercase tracking-wider text-xs rounded transition-all shadow-lg flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Order via WhatsApp (+91 7829 001 007)</span>
                  </button>

                  {/* Standard Web Checkout CTA */}
                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut || orderComplete}
                    className={`w-full py-3 bg-gold-500 hover:bg-gold-400 text-onyx-950 font-mono font-bold uppercase tracking-wider text-xs rounded transition-all shadow-xl flex items-center justify-center space-x-2 ${
                      isCheckingOut ? 'opacity-70 cursor-wait' : ''
                    }`}
                  >
                    {isCheckingOut ? (
                      <span>Processing Dispatch...</span>
                    ) : orderComplete ? (
                      <>
                        <Check className="w-4 h-4 text-onyx-950" />
                        <span>Order Received! Fresh Roasting Started</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Place Direct Order • {formatPrice(grandTotal)}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
