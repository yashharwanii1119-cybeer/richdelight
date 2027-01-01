import React from 'react';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../config/businessInfo';

export const POLICY_LINKS = [
  { id: 'about-us', label: 'About Us' },
  { id: 'contact-us', label: 'Contact Us' },
  { id: 'shipping-policy', label: 'Shipping & Delivery Policy' },
  { id: 'refund-policy', label: 'Refund & Cancellation Policy' },
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms-and-conditions', label: 'Terms & Conditions' },
];

export default function PolicyPage({ policyId, onSelectPolicy, onBackToStore }) {
  const renderContent = () => {
    switch (policyId) {
      case 'about-us':
        return (
          <div className="space-y-6">
            <header className="space-y-2 border-b border-[#7C3F24]/15 pb-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D97706] font-semibold">
                Our Story &amp; Standards
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2A1912]">
                About {BUSINESS_INFO.legalName}
              </h1>
            </header>

            <section className="space-y-4 text-sm sm:text-base text-[#2A1912]/85 leading-relaxed">
              <p>
                <strong>{BUSINESS_INFO.legalName}</strong> is an artisanal Indian
                dry fruits, saffron, and heritage gifting house dedicated to
                single-origin purity. Every harvest in our collection—from
                Kashmiri Mongra saffron and Mamra almonds to Iranian pistachios
                and Al-Ula Medjool dates—is sourced directly from trusted
                orchards and graded for size, aroma, and natural oil content.
              </p>
              <p>
                We operate with zero artificial preservatives, zero added sugars,
                and small-batch roasting so each pack arrives with peak crunch
                and freshness.
              </p>
            </section>

            <section className="rounded-2xl bg-[#F2E6DA]/65 border border-[#7C3F24]/15 p-5 sm:p-6 space-y-3">
              <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                Quality &amp; Hygiene Commitment
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[#2A1912]/80">
                <li>
                  Hygienically sorted, vacuum-sealed, and packed in food-grade
                  moisture-barrier containers.
                </li>
                <li>
                  Batch-level quality checks for freshness, weight accuracy, and
                  tamper-evident sealing prior to dispatch.
                </li>
                <li>
                  Transparent Indian Rupee (₹) pricing with clear pack weights
                  and no hidden charges.
                </li>
              </ul>
            </section>
          </div>
        );

      case 'contact-us':
        return (
          <div className="space-y-6">
            <header className="space-y-2 border-b border-[#7C3F24]/15 pb-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D97706] font-semibold">
                Customer Concierge
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2A1912]">
                Contact Us
              </h1>
              <p className="text-sm text-[#2A1912]/70">
                We are here to assist with orders, gifting inquiries, and
                post-delivery support.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#F2E6DA]/65 border border-[#7C3F24]/15 p-5 sm:p-6 space-y-4">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  {BUSINESS_INFO.legalName}
                </h2>
                <div className="space-y-3 text-sm text-[#2A1912]/85">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#7C3F24] shrink-0 mt-1" />
                    <span>{BUSINESS_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#7C3F24] shrink-0" />
                    <span>{BUSINESS_INFO.phone}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#7C3F24] shrink-0" />
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="underline decoration-[#7C3F24]/40 hover:text-[#7C3F24]"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#7C3F24] shrink-0" />
                    <span>{BUSINESS_INFO.businessHours}</span>
                  </p>
                  {BUSINESS_INFO.fssaiLicense && (
                    <p className="flex items-center gap-3 pt-1 text-xs text-[#2A1912]/70">
                      <ShieldCheck className="w-4 h-4 text-[#7C3F24] shrink-0" />
                      <span>FSSAI License: {BUSINESS_INFO.fssaiLicense}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FAF5F0] border border-[#7C3F24]/20 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                    Instant WhatsApp Support
                  </h2>
                  <p className="text-sm text-[#2A1912]/75 leading-relaxed">
                    Need help with an existing order, bulk corporate gifting, or
                    delivery tracking? Message our concierge directly on
                    WhatsApp.
                  </p>
                </div>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hello ${BUSINESS_INFO.legalName}, I have an inquiry regarding an order.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] py-3 px-5 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        );

      case 'shipping-policy':
        return (
          <div className="space-y-6">
            <header className="space-y-2 border-b border-[#7C3F24]/15 pb-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D97706] font-semibold">
                Last Updated: {BUSINESS_INFO.lastUpdated}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2A1912]">
                Shipping &amp; Delivery Policy
              </h1>
            </header>

            <div className="space-y-5 text-sm sm:text-base text-[#2A1912]/85 leading-relaxed">
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  1. Order Processing &amp; Dispatch
                </h2>
                <p>
                  All confirmed orders are freshly packed and dispatched within{' '}
                  <strong>1–2 business days</strong> (excluding Sundays and
                  public holidays). Orders placed after 4:00 PM IST are
                  processed on the next business day.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  2. Estimated Delivery Timeline (India)
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
                  <li>
                    <strong>Metro Cities:</strong> 2–4 business days after
                    dispatch.
                  </li>
                  <li>
                    <strong>Rest of India:</strong> 3–7 business days depending
                    on pincode serviceability.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  3. Shipping Fees &amp; Packaging
                </h2>
                <p>
                  We offer complimentary insured shipping on luxury hampers and
                  standard orders across India unless otherwise specified at
                  checkout. Because dry fruits and saffron are sensitive to
                  humidity, every order is sealed in food-grade, tamper-evident
                  packaging with protective cushioning.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  4. Order Tracking
                </h2>
                <p>
                  Once dispatched, tracking details are shared via email or
                  WhatsApp. For delivery assistance, contact us at{' '}
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="underline text-[#7C3F24]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        );

      case 'refund-policy':
        return (
          <div className="space-y-6">
            <header className="space-y-2 border-b border-[#7C3F24]/15 pb-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D97706] font-semibold">
                Last Updated: {BUSINESS_INFO.lastUpdated}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2A1912]">
                Refund &amp; Cancellation Policy
              </h1>
            </header>

            <div className="space-y-5 text-sm sm:text-base text-[#2A1912]/85 leading-relaxed">
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  1. Order Cancellation
                </h2>
                <p>
                  Orders may be cancelled <strong>before dispatch</strong> by
                  contacting us at{' '}
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="underline text-[#7C3F24]"
                  >
                    {BUSINESS_INFO.email}
                  </a>{' '}
                  or on WhatsApp with your Order / Payment ID. Once an order has
                  been dispatched, it cannot be cancelled.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  2. Returns &amp; Replacements (Perishable Food Items)
                </h2>
                <p>
                  Due to food safety and hygiene standards, opened or consumed
                  dry fruit packages cannot be returned. However, we offer a
                  full replacement or refund if you receive a{' '}
                  <strong>damaged, tampered, or spoiled</strong> package, or an
                  incorrect item.
                </p>
                <p>
                  Please report the issue within{' '}
                  <strong>48 hours of delivery</strong> by emailing{' '}
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="underline text-[#7C3F24]"
                  >
                    {BUSINESS_INFO.email}
                  </a>{' '}
                  with your Payment ID and a clear unboxing photo or short video.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  3. Refund Processing Timeline
                </h2>
                <p>
                  Approved refunds are initiated within 48 hours of
                  verification and credited back to your{' '}
                  <strong>original payment method via Razorpay</strong> within{' '}
                  <strong>5–7 business days</strong>, depending on your bank or
                  UPI provider.
                </p>
              </section>
            </div>
          </div>
        );

      case 'privacy-policy':
        return (
          <div className="space-y-6">
            <header className="space-y-2 border-b border-[#7C3F24]/15 pb-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D97706] font-semibold">
                Last Updated: {BUSINESS_INFO.lastUpdated}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2A1912]">
                Privacy Policy
              </h1>
            </header>

            <div className="space-y-5 text-sm sm:text-base text-[#2A1912]/85 leading-relaxed">
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  1. Information We Collect
                </h2>
                <p>
                  When you place an order with {BUSINESS_INFO.legalName}, we
                  collect your <strong>full name, email address, 10-digit
                  mobile number, shipping address, and pincode</strong> solely
                  to fulfill and deliver your order.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  2. How We Use Your Information
                </h2>
                <p>
                  Your details are used strictly for order processing, courier
                  dispatch, delivery updates via WhatsApp/email, and customer
                  support. We do not sell, rent, or trade your personal data to
                  third parties.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  3. Payment Security (Razorpay)
                </h2>
                <p>
                  All online payments (UPI, Credit/Debit Cards, NetBanking, and
                  Wallets) are processed securely through{' '}
                  <strong>Razorpay</strong>. {BUSINESS_INFO.legalName} does not
                  store or have access to your card numbers, CVV, or banking
                  credentials.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  4. Data Requests
                </h2>
                <p>
                  To update or delete your contact information, write to us at{' '}
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="underline text-[#7C3F24]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        );

      case 'terms-and-conditions':
      default:
        return (
          <div className="space-y-6">
            <header className="space-y-2 border-b border-[#7C3F24]/15 pb-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D97706] font-semibold">
                Last Updated: {BUSINESS_INFO.lastUpdated}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2A1912]">
                Terms &amp; Conditions
              </h1>
            </header>

            <div className="space-y-5 text-sm sm:text-base text-[#2A1912]/85 leading-relaxed">
              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  1. Pricing &amp; Currency
                </h2>
                <p>
                  All product prices on {BUSINESS_INFO.legalName} are listed in{' '}
                  <strong>Indian Rupees (INR / ₹)</strong> for the specified
                  pack weight. Prices are subject to seasonal harvest
                  availability and may be updated without prior notice.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  2. Order Acceptance &amp; Natural Variations
                </h2>
                <p>
                  Because dry fruits, dates, figs, and saffron are natural
                  agricultural harvests, minor variations in color, size, or
                  texture may occur while maintaining our net weight and grade
                  standards. We reserve the right to cancel or refund any order
                  in case of stock unavailability or pricing errors.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  3. Intellectual Property
                </h2>
                <p>
                  All brand names, product descriptions, and visual assets on
                  this website belong to {BUSINESS_INFO.legalName} and may not
                  be reproduced without written permission.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-[#2A1912]">
                  4. Governing Law &amp; Jurisdiction
                </h2>
                <p>
                  These terms are governed by the laws of India. Any disputes
                  arising from orders or use of this website shall be subject to
                  the jurisdiction of courts in India.
                </p>
              </section>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="min-h-[75vh] bg-[#FAF5F0] py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#7C3F24] hover:text-[#2A1912] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Store
          </button>

          <div className="flex flex-wrap gap-1.5">
            {POLICY_LINKS.map((item) => {
              const active = item.id === policyId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPolicy(item.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#7C3F24] text-[#FAF5F0]'
                      : 'bg-[#F2E6DA] text-[#2A1912]/80 hover:bg-[#7C3F24]/15'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Policy Card */}
        <article className="bg-[#FAF5F0] border border-[#7C3F24]/15 rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(42,25,18,0.04)]">
          {renderContent()}
        </article>

        {/* Bottom Back to Store */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 bg-[#7C3F24] hover:bg-[#66321C] text-[#FAF5F0] text-xs uppercase tracking-[0.15em] font-medium px-6 py-3 rounded-full transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Store
          </button>
        </div>
      </div>
    </section>
  );
}
