import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Shop', href: '#collections' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gifting', href: '#gifting' },
  { label: 'Our Heritage', href: '#heritage' },
  { label: 'Wholesale', href: '#gifting' },
  { label: 'Journal', href: '#footer' },
];

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <div className="bg-[#F2E6DA] text-[#2A1912] border-b border-[#7C3F24]/15 px-4 py-2 text-center">
        <p className="text-[10px] sm:text-xs font-medium tracking-[0.2em] uppercase">
          EXPERIENCE THE ART OF CURATED GOURMET DRY FRUITS • COMPLIMENTARY SHIPPING ON LUXURY HAMPERS
        </p>
      </div>

      {/* Main Sticky Navbar */}
      <div className="bg-[#FAF5F0]/95 backdrop-blur-md border-b border-[#7C3F24]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#2A1912] hover:text-[#7C3F24] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 sm:w-8 sm:h-8 text-[#7C3F24] transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                d="M18 3C11.5 9.5 8 15.5 8 21.5C8 27.2 12.5 32 18 32C23.5 32 28 27.2 28 21.5C28 15.5 24.5 9.5 18 3Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M18 7V29M18 14C15 12 12.5 13 11 15M18 19C21 17 23.5 18 25 20"
                stroke="#D97706"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.12em] text-[#2A1912]">
              RICH DELIGHT
            </span>
          </a>

          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.16em] font-medium text-[#2A1912]/85 hover:text-[#7C3F24] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D97706] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-1.5 text-[#2A1912] hover:text-[#7C3F24] transition-colors"
              aria-label="Toggle search"
            >
              <Search className="w-5 h-5 stroke-[1.6]" />
            </button>

            <a
              href="#collections"
              className="relative p-1.5 text-[#2A1912] hover:text-[#7C3F24] transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.6]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-1 bg-[#D97706] text-[#FAF5F0] text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative p-1.5 text-[#2A1912] hover:text-[#7C3F24] transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1 bg-[#7C3F24] text-[#FAF5F0] text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Live Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#7C3F24]/15 bg-[#FAF5F0] px-4 sm:px-6 lg:px-8 py-3">
            <div className="max-w-2xl mx-auto flex items-center gap-3">
              <Search className="w-4 h-4 text-[#7C3F24]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Kashmiri almonds, saffron, Medjool dates, gift hampers..."
                className="w-full bg-transparent text-sm text-[#2A1912] placeholder:text-[#2A1912]/45 focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs uppercase tracking-wider text-[#7C3F24] hover:text-[#D97706]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#2A1912]/60 hover:text-[#2A1912]"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2A1912]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-[#FAF5F0] h-full shadow-2xl border-r border-[#7C3F24]/15 flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#7C3F24]/15">
                <span className="font-serif text-xl font-semibold tracking-[0.12em] text-[#2A1912]">
                  RICH DELIGHT
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-[#2A1912] hover:text-[#7C3F24]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm uppercase tracking-[0.16em] font-medium text-[#2A1912] hover:text-[#7C3F24] py-1.5 border-b border-[#7C3F24]/10"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#7C3F24]/15">
              <p className="text-xs text-[#2A1912]/70 leading-relaxed">
                Artisanal single-origin dry fruits &amp; heritage gifting hampers.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
