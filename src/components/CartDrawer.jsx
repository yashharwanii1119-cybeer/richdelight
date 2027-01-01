import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, Leaf, ArrowRight } from 'lucide-react';
import { formatINR } from '../data/products';
import { BUSINESS_INFO } from '../config/businessInfo';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const buildWhatsAppOrderUrl = () => {
    const lines = [
      'Hello RICH DELIGHT! I would like to place an order:',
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
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2A1912]/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md bg-[#FAF5F0] h-full shadow-2xl border-l border-[#7C3F24]/15 flex flex-col justify-between z-10">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#7C3F24]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#7C3F24]" />
            <h2 className="font-serif text-2xl font-semibold text-[#2A1912]">
              Your Hamper Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#2A1912]/70 hover:text-[#7C3F24] transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F2E6DA] border border-[#7C3F24]/15 flex items-center justify-center text-[#7C3F24] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif text-2xl text-[#2A1912] mb-1">
                Your bag is empty
              </p>
              <p className="text-xs text-[#2A1912]/65 max-w-xs mb-6">
                Explore our single-origin dry fruits, saffron, and luxury gifting boxes to begin curating your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#7C3F24] text-[#FAF5F0] text-xs uppercase tracking-[0.14em] px-6 py-2.5 rounded-full hover:bg-[#66321C] transition-colors"
              >
                Explore Collections
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.id}-${item.weight}`}
                className="flex gap-4 p-3.5 rounded-2xl bg-[#F2E6DA]/55 border border-[#7C3F24]/15"
              >
                <div className="w-20 h-20 rounded-xl shrink-0 bg-[#F2E6DA] border border-[#7C3F24]/15 flex items-center justify-center text-[#7C3F24]">
                  <Leaf className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-base font-semibold text-[#2A1912] leading-snug truncate">
                        {item.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-wider text-[#7C3F24] font-medium mt-0.5">
                        Pack: {item.weight}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id, item.weight)}
                      className="text-[#2A1912]/45 hover:text-[#7C3F24] transition-colors p-1"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#7C3F24]/20 rounded-full bg-[#FAF5F0]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.weight, item.quantity - 1)
                        }
                        className="p-1.5 text-[#2A1912] hover:text-[#7C3F24]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-medium text-[#2A1912]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.weight, item.quantity + 1)
                        }
                        className="p-1.5 text-[#2A1912] hover:text-[#7C3F24]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-serif text-base font-semibold text-[#2A1912]">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-[#7C3F24]/15 bg-[#F2E6DA]/40 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-[#2A1912]/75">
                Subtotal
              </span>
              <span className="font-serif text-2xl font-semibold text-[#2A1912]">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#2A1912]/60">
              Complimentary insured shipping on luxury hampers across India.
            </p>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] py-3.5 px-6 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors shadow-sm cursor-pointer"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 border border-[#7C3F24]/30 hover:bg-[#F2E6DA] text-[#2A1912] py-3 px-6 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#7C3F24]" />
                Order via WhatsApp
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
