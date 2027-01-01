import React from 'react';
import { Gift, Briefcase, HeartHandshake, MessageCircle } from 'lucide-react';
import ArtisanalPlaceholder from './ArtisanalPlaceholder';
import { BUSINESS_INFO } from '../config/businessInfo';

const GIFTING_TIERS = [
  {
    icon: Gift,
    title: 'Festive Luxury Hampers',
    desc: 'Diwali, Eid, and milestone boxes wrapped in hand-loomed linen with brass-accented keepsake tins.',
  },
  {
    icon: HeartHandshake,
    title: 'Bespoke Wedding Favors',
    desc: 'Personalized monogrammed boxes and satin-ribboned jars curated for intimate & grand celebrations.',
  },
  {
    icon: Briefcase,
    title: 'Corporate & Wholesale',
    desc: 'Volume pricing, custom gold-foil branding, and pan-India concierge dispatch for executive gifting.',
  },
];

export default function GiftingSection() {
  const whatsappUrl =
    `https://wa.me/${BUSINESS_INFO.whatsapp}?text=` +
    encodeURIComponent(
      'Hello RICH DELIGHT! I would like to inquire about bespoke artisanal gifting hampers / bulk wholesale orders.'
    );

  return (
    <section id="gifting" className="py-16 sm:py-24 bg-[#FAF5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F2E6DA]/70 border border-[#7C3F24]/15 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7C3F24] font-medium mb-3">
              BESPOKE GIFTING &amp; WHOLESALE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2A1912] leading-tight mb-5">
              Curated Hampers for Memorable Occasions
            </h2>
            <p className="text-base text-[#2A1912]/80 leading-relaxed mb-8 max-w-xl">
              From executive corporate suites to royal wedding trousseau favors, our gifting concierge crafts custom assortments tailored to your palette, budget, and timeline.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-9">
              {GIFTING_TIERS.map((tier) => {
                const Icon = tier.icon;
                return (
                  <div
                    key={tier.title}
                    className="bg-[#FAF5F0] border border-[#7C3F24]/15 rounded-2xl p-4"
                  >
                    <Icon className="w-5 h-5 text-[#D97706] mb-2.5" />
                    <h3 className="font-serif text-lg font-semibold text-[#2A1912] mb-1">
                      {tier.title}
                    </h3>
                    <p className="text-xs text-[#2A1912]/70 leading-relaxed">
                      {tier.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] px-7 py-3.5 rounded-full text-xs sm:text-sm font-medium uppercase tracking-[0.14em] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Inquire via WhatsApp
              </a>
              <span className="text-xs text-[#2A1912]/65">
                Direct concierge response within 2 hours • Pan-India &amp; Global Dispatch
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full bg-[#F2E6DA]">
            <img
              src={`${import.meta.env.BASE_URL}images/artisanal-gifting-hamper.jpg`}
              alt="Bespoke Artisanal Gift Hampers — Festive, Wedding & Corporate"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A1912]/75 via-[#2A1912]/25 to-transparent p-6 pt-14 text-[#FAF5F0]">
              <p className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
                Bespoke Artisanal Gift Hampers
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F2E6DA]/90 mt-1">
                FESTIVE • WEDDING • CORPORATE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
