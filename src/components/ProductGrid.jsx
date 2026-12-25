import React from 'react';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) {
  return (
    <section id="collections" className="py-16 sm:py-24 bg-[#FAF5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#7C3F24]/15">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#7C3F24] font-medium mb-2">
              Artisanal Selection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2A1912] tracking-tight">
              CURATED COLLECTIONS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] font-medium text-[#7C3F24] hover:text-[#D97706] transition-colors self-start md:self-auto"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 mb-10 flex flex-wrap items-center gap-2.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-all duration-200 border ${
                  active
                    ? 'bg-[#7C3F24] text-[#FAF5F0] border-[#7C3F24] shadow-xs'
                    : 'bg-[#F2E6DA]/60 text-[#2A1912] border-[#7C3F24]/15 hover:border-[#D97706] hover:bg-[#F2E6DA]'
                }`}
              >
                {category}
              </button>
            );
          })}

          {searchQuery && (
            <span className="ml-auto text-xs text-[#2A1912]/65">
              Showing results for &ldquo;<strong className="text-[#7C3F24]">{searchQuery}</strong>&rdquo;
            </span>
          )}
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-[#F2E6DA]/50 rounded-2xl border border-[#7C3F24]/15">
            <p className="font-serif text-2xl text-[#2A1912] mb-2">
              No delicacies matched your search
            </p>
            <p className="text-sm text-[#2A1912]/65 mb-5">
              Try exploring all collections or clearing your search filter.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="bg-[#7C3F24] text-[#FAF5F0] text-xs uppercase tracking-[0.14em] px-6 py-2.5 rounded-full hover:bg-[#66321C] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
