import React, { useState } from 'react';
import {
  X,
  Lock,
  AlertCircle,
  RotateCcw,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { formatINR } from '../data/products';
import { initiateRazorpayPayment } from '../utils/razorpay';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  pincode: '',
};

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  subtotal,
  onPaymentSuccess,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [paymentError, setPaymentError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      nextErrors.address = 'Please enter your complete shipping address.';
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit pincode.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (paymentError) {
      setPaymentError('');
    }
  };

  const startPayment = async () => {
    if (!validate()) return;
    setPaymentError('');
    setIsProcessing(true);

    await initiateRazorpayPayment({
      amountInr: subtotal,
      items: cart,
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        pincode: form.pincode.trim(),
      },
      onSuccess: ({ paymentId, orderId }) => {
        setIsProcessing(false);
        onPaymentSuccess({
          paymentId,
          orderId,
          customer: { ...form },
          items: [...cart],
          total: subtotal,
        });
        setForm(INITIAL_FORM);
      },
      onFailure: (message) => {
        setIsProcessing(false);
        setPaymentError(message);
      },
      onDismiss: () => {
        setIsProcessing(false);
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    startPayment();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2A1912]/55 backdrop-blur-xs"
        onClick={!isProcessing ? onClose : undefined}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-2xl max-h-[92vh] bg-[#FAF5F0] border border-[#7C3F24]/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#7C3F24]/15 bg-[#F2E6DA]/60 flex items-center justify-between shrink-0">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7C3F24] font-semibold">
              RICH DELIGHT Checkout
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#2A1912]">
              Shipping &amp; Payment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="p-1.5 text-[#2A1912]/70 hover:text-[#7C3F24] transition-colors disabled:opacity-40"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-5 space-y-6"
          noValidate
        >
          {/* Payment Error Banner */}
          {paymentError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-800">
                    Payment Could Not Be Completed
                  </p>
                  <p className="text-xs text-red-700 mt-0.5">{paymentError}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={startPayment}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-red-800 hover:text-red-950 bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-full shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retry
              </button>
            </div>
          )}

          {/* Customer Details */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#2A1912] border-b border-[#7C3F24]/10 pb-1.5">
              Delivery Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#2A1912]/75 font-medium mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5F0] border border-[#7C3F24]/25 text-sm text-[#2A1912] placeholder:text-[#2A1912]/35 focus:outline-none focus:border-[#7C3F24]"
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-700 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#2A1912]/75 font-medium mb-1">
                  Mobile Number (10-digit) *
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) =>
                    handleChange('phone', e.target.value.replace(/\D/g, ''))
                  }
                  placeholder="9820000000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5F0] border border-[#7C3F24]/25 text-sm text-[#2A1912] placeholder:text-[#2A1912]/35 focus:outline-none focus:border-[#7C3F24]"
                />
                {errors.phone && (
                  <p className="text-[11px] text-red-700 mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#2A1912]/75 font-medium mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5F0] border border-[#7C3F24]/25 text-sm text-[#2A1912] placeholder:text-[#2A1912]/35 focus:outline-none focus:border-[#7C3F24]"
                />
                {errors.email && (
                  <p className="text-[11px] text-red-700 mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#2A1912]/75 font-medium mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) =>
                    handleChange('pincode', e.target.value.replace(/\D/g, ''))
                  }
                  placeholder="400001"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5F0] border border-[#7C3F24]/25 text-sm text-[#2A1912] placeholder:text-[#2A1912]/35 focus:outline-none focus:border-[#7C3F24]"
                />
                {errors.pincode && (
                  <p className="text-[11px] text-red-700 mt-1">{errors.pincode}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#2A1912]/75 font-medium mb-1">
                Shipping Address *
              </label>
              <textarea
                rows={2}
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Flat / House No., Building, Street, City, State"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5F0] border border-[#7C3F24]/25 text-sm text-[#2A1912] placeholder:text-[#2A1912]/35 focus:outline-none focus:border-[#7C3F24] resize-none"
              />
              {errors.address && (
                <p className="text-[11px] text-red-700 mt-1">{errors.address}</p>
              )}
            </div>
          </div>

          {/* Itemized Order Summary */}
          <div className="rounded-2xl bg-[#F2E6DA]/65 border border-[#7C3F24]/15 p-4 space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#2A1912]">
              Order Summary
            </h3>
            <ul className="divide-y divide-[#7C3F24]/10 text-xs">
              {cart.map((item) => (
                <li
                  key={`${item.id}-${item.weight}`}
                  className="py-2 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[#2A1912] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#2A1912]/60">
                      {item.weight} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium text-[#2A1912] shrink-0">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#7C3F24]/15 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-[#2A1912]/75 font-medium">
                Total Payable (INR)
              </span>
              <span className="font-serif text-2xl font-semibold text-[#7C3F24]">
                {formatINR(subtotal)}
              </span>
            </div>
          </div>

          {/* Submit */}
          <div className="space-y-2.5 pt-1">
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#7C3F24] hover:bg-[#66321C] disabled:opacity-60 text-[#FAF5F0] py-3.5 px-6 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors shadow-sm cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Opening Razorpay...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Pay Online • {formatINR(subtotal)}
                </>
              )}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#2A1912]/60">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7C3F24]" />
              Secured by Razorpay • UPI, Cards, NetBanking &amp; Wallets
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
