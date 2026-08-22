'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/data/coffeeData';

export type GrindOption = 
  | 'Whole Bean' 
  | 'Fine (Filter / Espresso / Moka)' 
  | 'Medium (Drip / Siphon / Aeropress)' 
  | 'Coarse (French Press / Cold Brew)'
  | 'Traditional Filter Grind';

export type BagOption = 
  | 'Standard Pack' 
  | 'Twin Pack (-5%)' 
  | 'Family Value Pack (-10%)';

export interface CartItem {
  id: string; // composite key: productId-grind-bagOption
  product: Product;
  quantity: number;
  grind: GrindOption;
  bagOption: BagOption;
  unitPrice: number;
}

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

interface CurrencyInfo {
  code: Currency;
  symbol: string;
  rate: number; // relative to INR
}

export const CURRENCIES: Record<Currency, CurrencyInfo> = {
  INR: { code: 'INR', symbol: '₹', rate: 1.0 },
  USD: { code: 'USD', symbol: '$', rate: 0.012 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.011 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0095 },
};

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, grind?: GrindOption, bagOption?: BagOption, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (amountInINR: number) => string;
  subtotal: number;
  itemCount: number;
  appliedDiscount: number; // percentage, e.g. 0.10
  discountCode: string;
  applyDiscountCode: (code: string) => { success: boolean; message: string };
  freeShippingThreshold: number;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  getWhatsAppOrderUrl: (customerName?: string, customerCity?: string) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currency, setCurrency] = useState<Currency>('INR');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountCode, setDiscountCode] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize cart from localStorage if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem('surprise_coffee_cart');
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('surprise_coffee_cart', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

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

  const addToCart = (
    product: Product,
    grind: GrindOption = 'Traditional Filter Grind',
    bagOption: BagOption = 'Standard Pack',
    quantity: number = 1
  ) => {
    const multiplier = calculateMultiplier(bagOption);
    const unitPrice = Math.round(product.price * multiplier);
    const id = `${product.id}__${grind}__${bagOption}`;

    setItems(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item =>
          item.id === id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prev, { id, product, quantity, grind, bagOption, unitPrice }];
      }
    });

    showToast(`Added "${product.name}" (${grind}) to your Cart.`);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setItems(prev =>
      prev
        .map(item => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const applyDiscountCode = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === 'SURPRISE10' || trimmed === 'KAAPI10') {
      setAppliedDiscount(0.1);
      setDiscountCode(trimmed);
      return { success: true, message: '10% Surprise Welcome Discount Applied!' };
    } else if (trimmed === 'KAAPI20' || trimmed === 'REFRESH20') {
      setAppliedDiscount(0.2);
      setDiscountCode(trimmed);
      return { success: true, message: '20% Special Blend Connoisseur Discount Applied!' };
    } else {
      return { success: false, message: 'Invalid code. Try "SURPRISE10".' };
    }
  };

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const freeShippingThreshold = 499.0; // INR

  const formatPrice = (amountInINR: number) => {
    const curr = CURRENCIES[currency];
    const converted = amountInINR * curr.rate;
    if (currency === 'INR') {
      return `₹${Math.round(converted).toLocaleString('en-IN')}`;
    }
    return `${curr.symbol}${converted.toFixed(2)}`;
  };

  const getWhatsAppOrderUrl = (customerName = '', customerCity = '') => {
    const phone = '917829001007'; // Official Surprise Coffee Customer Care
    let text = `Hello Surprise Coffee team! ☕\nI would like to place an order:\n\n`;
    
    items.forEach((item, index) => {
      text += `${index + 1}. *${item.product.name}* (${item.product.weight})\n`;
      text += `   - Grind: ${item.grind}\n`;
      text += `   - Option: ${item.bagOption}\n`;
      text += `   - Quantity: ${item.quantity} x ₹${item.unitPrice} = ₹${item.unitPrice * item.quantity}\n\n`;
    });

    const finalAmount = appliedDiscount > 0 ? Math.round(subtotal * (1 - appliedDiscount)) : subtotal;
    if (appliedDiscount > 0) {
      text += `Discount Code: ${discountCode} (${appliedDiscount * 100}% off)\n`;
    }
    text += `*Total Order Value: ₹${finalAmount}*\n\n`;
    if (customerName) text += `Name: ${customerName}\n`;
    if (customerCity) text += `City / Pincode: ${customerCity}\n`;
    text += `Please confirm availability and dispatch details!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        openCart,
        closeCart,
        currency,
        setCurrency,
        formatPrice,
        subtotal,
        itemCount,
        appliedDiscount,
        discountCode,
        applyDiscountCode,
        freeShippingThreshold,
        toastMessage,
        showToast,
        getWhatsAppOrderUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
