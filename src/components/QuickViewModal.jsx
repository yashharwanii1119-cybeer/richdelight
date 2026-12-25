import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingBag, MapPin, ShieldCheck } from 'lucide-react';
import { formatINR } from '../data/products';
import ArtisanalPlaceholder from './ArtisanalPlaceholder';

export default function QuickViewModal({
  product,
  initialVariant,
  onClose,
  onAddToCart,
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    if (product && initialVariant) {
      const idx = product.variants.findIndex(
        (v) => v.weight === initialVariant.weight
      );
      setSelectedIdx(idx >= 0 ? idx : 0);
    } else {
      setSelectedIdx(0);
    }
  }, [product, initialVariant]);

  if (!product) return null;

  const currentVariant = product.variants[selectedIdx] || product.variants[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#2A1912]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl bg-[#FAF5F0] border border-[#7C3F24]/20 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF5F0]/90 border border-[#7C3F24]/15 flex items-center justify-center text-[#2A1912] hover:text-[#7C3F24] transition-colors"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Placeholder */}
        <div className="bg-[#F2E6DA] aspect-square md:aspect-auto">
          <ArtisanalPlaceholder
            label={product.name}
            sublabel={product.category}
            category={product.category}
            className="border-0"
          />
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#7C3F24] font-medium mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>{product.origin}</span>
            </div>

            <h2 className="font-serif text-3xl font-semibold text-[#2A1912] leading-tight">
              {product.name}
            </h2>
            <p className="text-xs text-[#2A1912]/65 mt-1">{product.subtitle}</p>

            <div className="flex items-center gap-1.5 mt-3">
              <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" />
              <span className="text-sm font-medium text-[#2A1912]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-[#2A1912]/50">
                ({product.reviews} connoisseur reviews)
              </span>
            </div>

            <p className="mt-4 text-sm text-[#2A1912]/80 leading-relaxed">
              {product.description}
            </p>

            {/* Variants */}
            <div className="mt-5">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#2A1912]/60 block mb-2">
                Select Pack Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant, idx) => (
                  <button
                    key={variant.weight}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      idx === selectedIdx
                        ? 'bg-[#7C3F24] text-[#FAF5F0] border-[#7C3F24]'
                        : 'border-[#7C3F24]/20 text-[#2A1912] hover:border-[#D97706]'
                    }`}
                  >
                    {variant.weight}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[#7C3F24]/15">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#2A1912]/50 block">
                  Total Price
                </span>
                <span className="font-serif text-2xl font-semibold text-[#2A1912]">
                  {formatINR(currentVariant.price)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, currentVariant);
                  onClose();
                }}
                className="inline-flex items-center gap-2 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] text-xs uppercase tracking-[0.14em] font-medium px-6 py-3 rounded-full transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#2A1912]/65">
              <ShieldCheck className="w-4 h-4 text-[#7C3F24]" />
              <span>Nitrogen-flushed, vacuum-sealed for peak orchard freshness</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
