import React, { useState } from 'react';
import { Heart, Star, Eye, ShoppingBag, MessageCircle } from 'lucide-react';
import { formatINR } from '../data/products';
import { BUSINESS_INFO } from '../config/businessInfo';
import ArtisanalPlaceholder from './ArtisanalPlaceholder';

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const currentVariant = product.variants[selectedVariantIdx] || product.variants[0];

  return (
    <article className="group bg-[#FAF5F0] hover:bg-[#F2E6DA]/65 border border-[#7C3F24]/15 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-[0_2px_12px_rgba(42,25,18,0.03)] hover:shadow-[0_10px_28px_rgba(42,25,18,0.08)]">
      <div>
        {/* Image / Placeholder Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F2E6DA]">
          <ArtisanalPlaceholder
            label={product.name}
            sublabel={product.category}
            category={product.category}
            className="border-0 transition-transform duration-500 group-hover:scale-105"
          />

          {/* Badge */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#FAF5F0]/92 backdrop-blur-xs text-[#7C3F24] border border-[#7C3F24]/20 text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full">
              {product.badge}
            </span>
          )}

          {/* Wishlist Toggle */}
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF5F0]/90 backdrop-blur-xs border border-[#7C3F24]/15 flex items-center justify-center text-[#2A1912] hover:text-[#D97706] transition-colors"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-[#D97706] text-[#D97706]' : ''
              }`}
            />
          </button>

          {/* Quick View Overlay Button */}
          <button
            type="button"
            onClick={() => onQuickView(product, currentVariant)}
            className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 bg-[#2A1912]/85 hover:bg-[#7C3F24] text-[#FAF5F0] text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full inline-flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>

        {/* Content */}
        <div className="p-5 pb-3">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#7C3F24] font-medium">
              {product.origin}
            </span>
            <div className="flex items-center gap-1 text-xs font-medium text-[#2A1912]">
              <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[#2A1912]/45 text-[11px]">({product.reviews})</span>
            </div>
          </div>

          <h3 className="font-serif text-xl font-semibold text-[#2A1912] leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-[#2A1912]/65 mt-1 line-clamp-1">
            {product.subtitle}
          </p>

          {/* Variant Selector */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.variants.map((variant, idx) => {
              const active = idx === selectedVariantIdx;
              return (
                <button
                  key={variant.weight}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-full border transition-colors ${
                    active
                      ? 'bg-[#7C3F24] text-[#FAF5F0] border-[#7C3F24]'
                      : 'bg-transparent text-[#2A1912]/80 border-[#7C3F24]/20 hover:border-[#D97706]'
                  }`}
                >
                  {variant.weight}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Price & Add to Cart */}
      <div className="px-5 pb-5 pt-3 border-t border-[#7C3F24]/10 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#2A1912]/50 block">
            Price
          </span>
          <span className="font-serif text-xl font-semibold text-[#2A1912]">
            {formatINR(currentVariant.price)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
              `Hello RICH DELIGHT! I would like to order ${product.name} (${currentVariant.weight}) — ${formatINR(
                currentVariant.price
              )}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Order via WhatsApp"
            aria-label={`Order ${product.name} via WhatsApp`}
            className="w-9 h-9 rounded-full border border-[#7C3F24]/25 hover:bg-[#F2E6DA] text-[#7C3F24] inline-flex items-center justify-center transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => onAddToCart(product, currentVariant)}
            className="inline-flex items-center gap-2 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] text-xs font-medium uppercase tracking-[0.12em] px-4 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}
