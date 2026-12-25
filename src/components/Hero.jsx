import React from 'react';
import { ArrowRight, Leaf, Award, ShieldCheck } from 'lucide-react';
import ArtisanalPlaceholder from './ArtisanalPlaceholder';

export default function Hero() {
  return (
    <section className="bg-[#FAF5F0] border-b border-[#7C3F24]/15 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[660px]">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-12 lg:py-20">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#7C3F24] mb-4">
            NATURE&apos;S FINEST HARVEST, CRAFTED FOR CONNOISSEURS
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#2A1912] leading-[1.03] mb-6">
            RICH DELIGHT
          </h1>

          <p className="text-base sm:text-lg text-[#2A1912]/80 leading-relaxed max-w-xl mb-8">
            Hand-selected artisanal dry fruits, roasted nuts, and heritage gifting boxes sourced from world-class orchards.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#collections"
              className="inline-flex items-center gap-2.5 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Explore Collections
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#gifting"
              className="inline-flex items-center gap-2 border border-[#D97706] text-[#2A1912] hover:bg-[#D97706] hover:text-[#FAF5F0] px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] rounded-full transition-all duration-300"
            >
              Discover Artisanal Gifting
            </a>
          </div>

          {/* Trust Badges Row */}
          <div className="pt-6 border-t border-[#7C3F24]/15 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#2A1912]/80 tracking-wide">
            <span className="inline-flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#7C3F24]" />
              100% Organic
            </span>
            <span className="text-[#7C3F24]/30">•</span>
            <span className="inline-flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D97706]" />
              Single-Origin
            </span>
            <span className="text-[#7C3F24]/30">•</span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7C3F24]" />
              Heritage Sourced
            </span>
          </div>
        </div>

        {/* Right Column: Minimalist Palette 01 Placeholder */}
        <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-full bg-[#F2E6DA]">
          <ArtisanalPlaceholder
            label="Assorted Heritage Dry Fruit & Saffron Reserve"
            sublabel="Medjool Dates • Mamra Almonds • Pistachios • Figs"
            category="Gift Boxes"
            className="border-0"
          />
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 bg-[#FAF5F0]/92 backdrop-blur-sm border border-[#7C3F24]/15 px-5 py-3.5 rounded-xl max-w-xs">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7C3F24] font-semibold">
              Harvest Reserve 2026
            </p>
            <p className="font-serif text-lg text-[#2A1912] leading-snug mt-0.5">
              Hand-packed in small batches with zero preservatives
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
