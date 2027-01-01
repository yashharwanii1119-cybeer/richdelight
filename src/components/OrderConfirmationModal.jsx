import React from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { formatINR } from '../data/products';
import { BUSINESS_INFO } from '../config/businessInfo';

export default function OrderConfirmationModal({ order, onClose }) {
  if (!order) return null;

  const buildWhatsAppConfirmationUrl = () => {
    const lines = [
      'Hello RICH DELIGHT! I have completed my online payment:',
      '',
      `Payment ID: ${order.paymentId}`,
      ...(order.orderId ? [`Order ID: ${order.orderId}`] : []),
      `Customer: ${order.customer.fullName}`,
      `Phone: ${order.customer.phone}`,
      `Address: ${order.customer.address}, Pincode: ${order.customer.pincode}`,
      '',
      'Items Ordered:',
      ...order.items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.weight}) × ${item.quantity} — ${formatINR(
            item.price * item.quantity
          )}`
      ),
      '',
      `Total Paid: ${formatINR(order.total)}`,
    ];

    return `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2A1912]/55 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg max-h-[92vh] bg-[#FAF5F0] border border-[#7C3F24]/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#2A1912]/60 hover:text-[#7C3F24] transition-colors"
          aria-label="Close confirmation"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto px-6 py-7 space-y-5">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-full bg-[#F2E6DA] border border-[#7C3F24]/20 flex items-center justify-center text-[#7C3F24] mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#D97706] font-semibold">
              Payment Successful
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#2A1912]">
              Thank You, {order.customer.fullName}
            </h2>
            <p className="text-xs text-[#2A1912]/70 max-w-sm mx-auto">
              Your artisanal order has been received and is being prepared with care.
            </p>
          </div>

          {/* Payment Reference */}
          <div className="rounded-xl bg-[#F2E6DA]/70 border border-[#7C3F24]/15 p-4 text-xs space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#2A1912]/65 uppercase tracking-wider text-[10px]">
                Razorpay Payment ID
              </span>
              <span className="font-mono font-semibold text-[#7C3F24] select-all">
                {order.paymentId}
              </span>
            </div>
            {order.orderId && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#2A1912]/65 uppercase tracking-wider text-[10px]">
                  Order ID
                </span>
                <span className="font-mono text-[#2A1912] select-all">
                  {order.orderId}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#7C3F24]/10">
              <span className="text-[#2A1912]/65 uppercase tracking-wider text-[10px]">
                Total Paid
              </span>
              <span className="font-serif text-lg font-semibold text-[#2A1912]">
                {formatINR(order.total)}
              </span>
            </div>
          </div>

          {/* Items Ordered */}
          <div className="space-y-2">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#2A1912]/70 font-semibold">
              Items Ordered
            </h3>
            <ul className="divide-y divide-[#7C3F24]/10 rounded-xl border border-[#7C3F24]/15 bg-[#FAF5F0] px-4 text-xs">
              {order.items.map((item) => (
                <li
                  key={`${item.id}-${item.weight}`}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <span className="text-[#2A1912]">
                    {item.name}{' '}
                    <span className="text-[#2A1912]/55">
                      ({item.weight} × {item.quantity})
                    </span>
                  </span>
                  <span className="font-medium text-[#2A1912] shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <a
              href={buildWhatsAppConfirmationUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] py-3.5 px-6 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Send Order Confirmation on WhatsApp
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-6 rounded-full border border-[#7C3F24]/25 text-xs uppercase tracking-[0.14em] text-[#2A1912] hover:bg-[#F2E6DA] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
