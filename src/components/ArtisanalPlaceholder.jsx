import React from 'react';
import { Leaf, Gift, Sparkles, Nut } from 'lucide-react';

const ICON_MAP = {
  'Gift Boxes': Gift,
  'Dates & Figs': Leaf,
  'Roasted Nuts': Nut,
  'Saffron & Spices': Sparkles,
};

export default function ArtisanalPlaceholder({
  label,
  sublabel,
  category,
  className = '',
}) {
  const Icon = ICON_MAP[category] || Leaf;

  return (
    <div
      className={`w-full h-full bg-[#F2E6DA] border border-[#7C3F24]/15 flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-[#FAF5F0] border border-[#7C3F24]/15 flex items-center justify-center text-[#7C3F24] mb-3 shadow-xs">
        <Icon className="w-5 h-5 stroke-[1.5]" />
      </div>
      <p className="font-serif text-lg sm:text-xl font-semibold text-[#2A1912] leading-snug max-w-[220px]">
        {label}
      </p>
      {sublabel && (
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#7C3F24] font-medium mt-1.5">
          {sublabel}
        </p>
      )}
    </div>
  );
}
