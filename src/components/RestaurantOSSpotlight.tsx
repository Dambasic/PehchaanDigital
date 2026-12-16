import React, { useState } from 'react';
import {
  QrCode,
  ChefHat,
  Clock,
  CreditCard,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Send,
  Store,
  ShieldCheck,
  Phone
} from 'lucide-react';
import {
  RESTAURANT_OS_PHONE,
  COMMON_MESSAGES,
  getRestaurantOSWhatsAppUrl,
  buildRestaurantOSDemoMessage,
  RestaurantOSDemoFormData
} from '../utils/whatsapp';
import { trackWhatsAppClick, trackConversion } from '../utils/analytics';

const OUTLET_SCALES = [
  'Dine-in Restaurant (1–10 Tables)',
  'Dine-in Restaurant (10–25 Tables)',
  'Cafe / QSR / Bakery',
  'Cloud Kitchen / Takeaway',
  'Multi-Outlet / Hotel Group'
];

export const RestaurantOSSpotlight: React.FC = () => {
  const [formData, setFormData] = useState<RestaurantOSDemoFormData>({
    ownerName: '',
    restaurantName: '',
    phone: '',
    city: '',
    outletScale: OUTLET_SCALES[0]
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.ownerName.trim()) {
      newErrors.ownerName = 'Please enter your name.';
    }
    if (!formData.restaurantName.trim()) {
      newErrors.restaurantName = 'Please enter your restaurant or cafe name.';
    }

    const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Please enter your 10-digit mobile number.';
    } else if (cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    trackConversion('Restaurant OS Demo Form', 'Pehchaan Restaurant OS');
    trackWhatsAppClick('Restaurant OS Demo Form (+91 9022241719)', 'Pehchaan Restaurant OS');

    const message = buildRestaurantOSDemoMessage(formData);
    const whatsappUrl = getRestaurantOSWhatsAppUrl(message);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
    }, 8000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const features = [
    {
      icon: QrCode,
      title: 'QR Menu & Table Ordering',
      desc: 'Scannable table QR menus with live order tracking — zero app downloads for guests.',
      color: 'text-brand-orange bg-brand-orange/15 border-brand-orange/25'
    },
    {
      icon: ChefHat,
      title: 'Live Kitchen Display (KDS)',
      desc: 'Instant order sync to kitchen & waiter hub so dishes never get missed or delayed.',
      color: 'text-sky-400 bg-sky-500/15 border-sky-400/25'
    },
    {
      icon: Clock,
      title: 'Smart Table Floor Timers',
      desc: 'Live table occupancy timers and floor layout tracking to maximize dine-in turnover.',
      color: 'text-amber-400 bg-amber-500/15 border-amber-400/25'
    },
    {
      icon: CreditCard,
      title: 'GST POS, Billing & Analytics',
      desc: '1-click GST receipts, UPI/cash tracking, inventory control & white-label branding.',
      color: 'text-emerald-400 bg-emerald-500/15 border-emerald-400/25'
    }
  ];

  return (
    <section
      id="restaurant-os"
      aria-labelledby="restaurant-os-heading"
      className="relative py-14 md:py-20 bg-gradient-to-br from-brand-navy-deep via-brand-navy to-brand-navy-dark text-white overflow-hidden border-y border-white/10 scroll-mt-24"
    >
      {/* Subtle decorative glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Product Spotlight & Direct Demo CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Flagship Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-orange/15 border border-brand-orange/40 text-xs font-bold uppercase tracking-wider text-brand-orange">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flagship Product</span>
              <span className="text-white/40">•</span>
              <span className="text-white">Built by Pehchaan Digital</span>
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <h2
                id="restaurant-os-heading"
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.12]"
              >
                Pehchaan{' '}
                <span className="text-brand-orange">Restaurant OS</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Complete all-in-one operating system for restaurants, cafes &amp; hospitality brands.
                Run <strong className="text-white">QR Ordering, Kitchen Display (KDS), Smart Table Timers &amp; GST POS</strong> in one unified platform — with your own white-label branding.
              </p>
            </div>

            {/* 4 Key Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-white/5 hover:bg-white/[0.08] border border-white/10 rounded-2xl p-4 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${f.color}`}>
                      <f.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{f.title}</h3>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Zero Commission per Order
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Store className="w-4 h-4 text-brand-orange" />
                White-Label Restaurant Branding
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                Fast Onboarding in 24 Hours
              </span>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={getRestaurantOSWhatsAppUrl(COMMON_MESSAGES.restaurantOSDemo)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick('Restaurant OS Hero Spotlight: Get Your Demo Now', 'Pehchaan Restaurant OS')
                }
                className="inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm sm:text-base px-7 py-4 rounded-full shadow-orange-glow transition-all duration-200 active:scale-95"
              >
                <MessageCircle className="w-5 h-5 fill-white text-white shrink-0" />
                <span>Get Your Demo Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={getRestaurantOSWhatsAppUrl(COMMON_MESSAGES.restaurantOSDemo)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick('Restaurant OS Direct Number Pill', 'Pehchaan Restaurant OS')
                }
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm px-5 py-3.5 rounded-full transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: {RESTAURANT_OS_PHONE}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Instant Website WhatsApp Demo Enquiry Form */}
          <div className="lg:col-span-5">
            <div className="bg-white text-brand-navy-deep rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 relative">
              {/* Top Tag */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange-light border border-brand-orange/30 text-brand-orange text-[11px] font-extrabold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Product Demo
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {RESTAURANT_OS_PHONE}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy-deep tracking-tight">
                Get Your Demo Now
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-5">
                Enter your restaurant details below to start an instant WhatsApp demo enquiry directly with our Restaurant OS team.
              </p>

              {isSubmitted && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-2.5 text-xs sm:text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Opening WhatsApp for your Demo!</p>
                    <p className="text-emerald-700 mt-0.5">
                      If it didn&apos;t open automatically,{' '}
                      <a
                        href={getRestaurantOSWhatsAppUrl(buildRestaurantOSDemoMessage(formData))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold text-emerald-900"
                      >
                        click here to message {RESTAURANT_OS_PHONE}
                      </a>.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="ros-ownerName"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1"
                    >
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="ros-ownerName"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      placeholder="e.g. Rohan Patil"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-brand-soft/60 text-brand-navy-deep text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 ${
                        errors.ownerName ? 'border-red-400 bg-red-50/30' : 'border-brand-border focus:border-brand-navy'
                      }`}
                    />
                    {errors.ownerName && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.ownerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ros-restaurantName"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1"
                    >
                      Restaurant / Cafe <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="ros-restaurantName"
                      name="restaurantName"
                      value={formData.restaurantName}
                      onChange={handleChange}
                      placeholder="e.g. Spice Bistro"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-brand-soft/60 text-brand-navy-deep text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 ${
                        errors.restaurantName ? 'border-red-400 bg-red-50/30' : 'border-brand-border focus:border-brand-navy'
                      }`}
                    />
                    {errors.restaurantName && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.restaurantName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="ros-phone"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1"
                    >
                      Mobile / WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <div
                      className={`flex rounded-xl border bg-brand-soft/60 overflow-hidden focus-within:ring-2 focus-within:ring-brand-orange/40 ${
                        errors.phone ? 'border-red-400 bg-red-50/30' : 'border-brand-border focus-within:border-brand-navy'
                      }`}
                    >
                      <span className="inline-flex items-center px-2.5 bg-slate-100 text-slate-600 font-semibold text-xs border-r border-brand-border">
                        +91
                      </span>
                      <input
                        type="tel"
                        id="ros-phone"
                        name="phone"
                        maxLength={10}
                        inputMode="numeric"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className="w-full px-3 py-2.5 text-brand-navy-deep text-sm bg-transparent focus:outline-none"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ros-city"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1"
                    >
                      City
                    </label>
                    <input
                      type="text"
                      id="ros-city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Pune"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-soft/60 text-brand-navy-deep text-sm focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-orange/40"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ros-outletScale"
                    className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1"
                  >
                    Restaurant Type &amp; Size
                  </label>
                  <select
                    id="ros-outletScale"
                    name="outletScale"
                    value={formData.outletScale}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-soft/60 text-brand-navy-deep text-sm focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-orange/40"
                  >
                    {OUTLET_SCALES.map((scale) => (
                      <option key={scale} value={scale}>
                        {scale}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm tracking-wide shadow-md transition-all active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Demo Enquiry on WhatsApp</span>
                </button>

                <p className="text-[11px] text-center text-slate-500">
                  Direct WhatsApp Demo Desk: <strong className="text-brand-navy">{RESTAURANT_OS_PHONE}</strong> • Instant response
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
