import React, { useState } from 'react';
import {
  MessageCircle,
  ShoppingBag,
  Plus,
  Minus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { BUSINESS_INFO } from '../config/businessInfo';
import { useCart } from '../context/CartContext';
import ArtisanalPlaceholder from './ArtisanalPlaceholder';

function HeroProductCard({ product, onAddToast }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { cart, addToCart, updateQuantity } = useCart();

  const currentVariant = product.variants[selectedIdx] || product.variants[0];
  const cartItem = cart.find(
    (item) => item.id === product.id && item.weight === currentVariant.weight
  );
  const qty = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(product, currentVariant);
    if (onAddToast) {
      onAddToast(`Added ${currentVariant.weight} ${product.name} to cart`);
    }
  };

  const itemWhatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.legalName}! I would like to order ${product.name} (${currentVariant.weight}) — ${formatINR(
      currentVariant.price
    )}.`
  )}`;

  return (
    <article className="group bg-[#FAF5F0] border border-[#7C3F24]/15 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(42,25,18,0.08)]">
      <div>
        {/* Compact Visual */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F2E6DA]">
          <ArtisanalPlaceholder
            label={product.name}
            sublabel={product.origin}
            category={product.category}
            className="border-0 p-3 transition-transform duration-300 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute top-2 left-2 bg-[#FAF5F0]/95 text-[#7C3F24] border border-[#7C3F24]/20 text-[9px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 rounded-full">
              {product.badge}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="p-3 sm:p-3.5">
          <h3 className="font-serif text-base sm:text-lg font-semibold text-[#2A1912] leading-snug line-clamp-1">
            {product.name}
          </h3>

          {/* Pack-Weight Selector Pills */}
          <div className="mt-2 flex flex-wrap gap-1">
            {product.variants.map((variant, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={variant.weight}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`px-2 py-0.5 text-[10px] font-medium rounded-full border transition-all duration-200 ${
                    active
                      ? 'bg-[#7C3F24] text-[#FAF5F0] border-[#7C3F24]'
                      : 'bg-transparent text-[#2A1912]/75 border-[#7C3F24]/20 hover:border-[#D97706]'
                  }`}
                >
                  {variant.weight}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Price & One-Tap Action Row */}
      <div className="px-3 sm:px-3.5 pb-3 sm:pb-3.5 pt-2 border-t border-[#7C3F24]/10 flex items-center justify-between gap-2">
        <span className="font-serif text-base sm:text-lg font-bold text-[#D97706] transition-all duration-200">
          {formatINR(currentVariant.price)}
        </span>

        <div className="flex items-center gap-1.5">
          {qty > 0 ? (
            <div className="inline-flex items-center border border-[#7C3F24] rounded-full bg-[#7C3F24] text-[#FAF5F0]">
              <button
                type="button"
                onClick={() =>
                  updateQuantity(product.id, currentVariant.weight, qty - 1)
                }
                className="p-1.5 hover:bg-[#66321C] rounded-l-full transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-2 text-xs font-semibold">{qty}</span>
              <button
                type="button"
                onClick={() =>
                  updateQuantity(product.id, currentVariant.weight, qty + 1)
                }
                className="p-1.5 hover:bg-[#66321C] rounded-r-full transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] text-[11px] font-medium uppercase tracking-[0.1em] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              Add
            </button>
          )}

          <a
            href={itemWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Buy on WhatsApp"
            aria-label={`Buy ${product.name} (${currentVariant.weight}) on WhatsApp`}
            className="p-1.5 rounded-full border border-[#7C3F24]/25 text-[#7C3F24] hover:bg-[#D97706] hover:text-[#FAF5F0] hover:border-[#D97706] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Hero({ onOpenCart, onAddToast }) {
  const { totalCount } = useCart();
  const featuredProducts = PRODUCTS.slice(0, 4);

  const generalWhatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.legalName}! I would like to place an order from your Jodhpur store.`
  )}`;

  return (
    <section className="bg-[#FAF5F0] border-b border-[#7C3F24]/15 py-6 sm:py-8 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Compact Brand Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#7C3F24]/15">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#2A1912] leading-[1.1]">
              Handpicked Royal Dry Fruits, Delivered Fresh from Jodhpur
            </h1>
            <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#2A1912]/80 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#7C3F24]" />
                FSSAI Verified ({BUSINESS_INFO.fssaiLicense})
              </span>
              <span className="text-[#7C3F24]/35">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                Freshly Packed
              </span>
              <span className="text-[#7C3F24]/35">•</span>
              <span>Direct WhatsApp &amp; Quick Checkout</span>
            </p>
          </div>

          {/* Compact Dual CTAs */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#7C3F24] text-[#7C3F24] hover:bg-[#7C3F24] hover:text-[#FAF5F0] px-4 py-2.5 rounded-full text-xs font-medium uppercase tracking-[0.12em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              View Cart
              {totalCount > 0 && (
                <span className="bg-[#D97706] text-[#FAF5F0] text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Above-the-Fold 4-Column Product Showcase */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {featuredProducts.map((product) => (
            <HeroProductCard
              key={product.id}
              product={product}
              onAddToast={onAddToast}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
