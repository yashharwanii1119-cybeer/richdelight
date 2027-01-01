import React from 'react';
import { Sprout, Sparkles, Sun } from 'lucide-react';

const PILLARS = [
  {
    icon: Sprout,
    title: 'Single-Origin Orchards',
    desc: 'Direct partnerships with heritage growers in Pampore, Kerman, Kandahar, and Al-Ula.',
  },
  {
    icon: Sparkles,
    title: 'Hand-Graded Reserve',
    desc: 'Every kernel and stigma is hand-sorted for uniform size, natural oil richness, and aroma.',
  },
  {
    icon: Sun,
    title: 'Zero-Preservative Craft',
    desc: 'Sun-cured and small-batch roasted with no artificial glazing, sulfur, or synthetic oils.',
  },
];

export default function HeritageSection() {
  return (
    <section
      id="heritage"
      className="py-16 sm:py-24 bg-[#F2E6DA] border-y border-[#7C3F24]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Arch-Top Image Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="relative rounded-t-[220px] rounded-b-2xl overflow-hidden border border-[#7C3F24]/20 shadow-lg bg-[#FAF5F0] aspect-[4/5]">
              <img
                src={`${import.meta.env.BASE_URL}images/heritage-orchard-harvest.jpg`}
                alt="Single-Origin Orchard Harvest — sunlit almond and pistachio trees with woven harvest baskets"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A1912]/75 via-[#2A1912]/25 to-transparent p-6 pt-14 text-[#FAF5F0]">
                <p className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
                  Single-Origin Orchard Harvest
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#F2E6DA]/90 mt-1">
                  Pampore • Kerman • Kandahar • Al-Ula
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-4 sm:right-6 bg-[#FAF5F0] border border-[#7C3F24]/20 px-5 py-3.5 rounded-xl shadow-md">
              <p className="font-serif text-2xl font-semibold text-[#7C3F24]">
                100% Pure
              </p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#2A1912]/75">
                Small-Batch Harvest
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Story */}
        <div className="lg:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7C3F24] font-medium mb-3">
            OUR HERITAGE &amp; SOURCING
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2A1912] leading-tight mb-6">
            Rooted in Soil, Sun &amp; Generational Craft
          </h2>
          <p className="text-base text-[#2A1912]/80 leading-relaxed mb-8 max-w-2xl">
            At RICH DELIGHT, we believe true luxury lies in provenance. Rather than sourcing from commodity markets, our master graders travel to high-altitude orchards at peak harvest—bringing you unbleached Mamra almonds, crimson Pampore saffron, and sun-cured mountain figs in their purest form.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#7C3F24]/15">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="space-y-2">
                  <div className="w-9 h-9 rounded-full bg-[#FAF5F0] border border-[#7C3F24]/20 flex items-center justify-center text-[#7C3F24]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#2A1912]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#2A1912]/75 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
