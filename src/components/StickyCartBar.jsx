import React from 'react';
import { ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import { formatINR } from '../data/products';
import { BUSINESS_INFO } from '../config/businessInfo';
import { useCart } from '../context/CartContext';

export default function StickyCartBar({ onCheckout }) {
  const { cart, totalCount, subtotal } = useCart();

  if (totalCount === 0) return null;

  const buildWhatsAppOrderUrl = () => {
    const lines = [
      `Hello ${BUSINESS_INFO.legalName}! I would like to place an order:`,
      '',
      ...cart.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.weight}) × ${item.quantity} — ${formatINR(
            item.price * item.quantity
          )}`
      ),
      '',
      `Total: ${formatINR(subtotal)}`,
      'Please confirm availability and delivery details.',
    ];
    return `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <div className="fixed bottom-0 inset-x-0 md:bottom-5 md:right-6 md:left-auto z-40 p-3 md:p-0 pointer-events-none">
      <div className="pointer-events-auto bg-[#2A1912] text-[#FAF5F0] border border-[#D97706]/35 rounded-2xl md:rounded-full shadow-2xl px-4 py-3 md:px-5 md:py-2.5 flex items-center justify-between gap-3 md:gap-5 max-w-xl mx-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[#7C3F24] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4 text-[#FAF5F0]" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-medium text-[#FAF5F0]/85">
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </p>
            <p className="font-serif text-base sm:text-lg font-semibold text-[#D97706]">
              {formatINR(subtotal)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#FAF5F0]/25 hover:border-[#D97706] hover:text-[#D97706] text-[#FAF5F0] text-[11px] font-medium uppercase tracking-[0.1em] px-3 py-2 rounded-full transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WhatsApp Order</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onCheckout}
            className="inline-flex items-center gap-1.5 bg-[#D97706] hover:bg-[#b86305] text-[#FAF5F0] text-[11px] font-semibold uppercase tracking-[0.1em] px-4 py-2 rounded-full transition-colors cursor-pointer"
          >
            Checkout
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
