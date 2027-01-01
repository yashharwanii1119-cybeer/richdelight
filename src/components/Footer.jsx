import React, { useState } from 'react';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../config/businessInfo';
import { POLICY_LINKS } from '../pages/PolicyPage';

export default function Footer({ onSelectCategory, onOpenPolicy }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-[#2A1912] text-[#FAF5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Bio */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#FAF5F0]">
                RICH DELIGHT
              </span>
            </div>
            <p className="text-sm text-[#FAF5F0]/75 leading-relaxed max-w-sm">
              Purveyors of single-origin artisanal dry fruits, saffron, and bespoke heritage gifting hampers—crafted for connoisseurs who value provenance and purity.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#D97706]">
              100% Organic • Zero Preservatives
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#D97706] font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF5F0]/75">
              <li>
                <a href="#collections" className="hover:text-[#D97706] transition-colors">
                  Shop All
                </a>
              </li>
              <li>
                <a href="#heritage" className="hover:text-[#D97706] transition-colors">
                  Our Heritage
                </a>
              </li>
              <li>
                <a href="#gifting" className="hover:text-[#D97706] transition-colors">
                  Artisanal Gifting
                </a>
              </li>
              <li>
                <a href="#gifting" className="hover:text-[#D97706] transition-colors">
                  Corporate &amp; Wholesale
                </a>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#D97706] font-semibold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF5F0]/75">
              {['Gift Boxes', 'Dates & Figs', 'Roasted Nuts', 'Saffron & Spices'].map(
                (cat) => (
                  <li key={cat}>
                    <a
                      href="#collections"
                      onClick={() => onSelectCategory(cat)}
                      className="hover:text-[#D97706] transition-colors"
                    >
                      {cat}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Policies & Information */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#D97706] font-semibold">
              Policies &amp; Information
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF5F0]/75">
              {POLICY_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPolicy?.(item.id);
                    }}
                    className="hover:text-[#D97706] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2.5">
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#D97706] font-semibold">
                Atelier &amp; Concierge
              </h3>
              <p className="text-sm text-[#FAF5F0]/75 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="text-sm text-[#FAF5F0]/75 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>{BUSINESS_INFO.phone}</span>
              </p>
              <p className="text-sm text-[#FAF5F0]/75 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </p>
              {BUSINESS_INFO.fssaiLicense && (
                <p className="text-xs text-[#FAF5F0]/60">
                  FSSAI: {BUSINESS_INFO.fssaiLicense}
                </p>
              )}
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.16em] text-[#FAF5F0]/90 mb-2">
                Join the Harvest Journal
              </h4>
              {subscribed ? (
                <p className="text-xs text-[#D97706]">
                  Thank you for subscribing to our seasonal harvest notes.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 bg-[#FAF5F0]/10 border border-[#FAF5F0]/20 rounded-full px-4 py-2 text-xs text-[#FAF5F0] placeholder:text-[#FAF5F0]/45 focus:outline-none focus:border-[#D97706]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="bg-[#D97706] hover:bg-[#b86305] text-[#FAF5F0] p-2.5 rounded-full transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#FAF5F0]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5F0]/55">
          <p>© {new Date().getFullYear()} RICH DELIGHT. All rights reserved.</p>
          <p>Crafted with reverence for nature&apos;s finest harvests.</p>
        </div>
      </div>
    </footer>
  );
}
