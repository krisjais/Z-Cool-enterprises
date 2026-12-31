'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Camera, MessageSquare, Phone, ArrowRight } from 'lucide-react';
import QuoteModal from '../ui/QuoteModal';
import { COMPANY_DETAILS } from '@/constants/company';
import { gsap } from '@/lib/gsap';

const QUICK_CATEGORIES = [
  { value: '', label: 'All Compressor Types' },
  { value: 'Scroll Compressors', label: 'Scroll Compressors' },
  { value: 'Rotary Compressors', label: 'Rotary Compressors' },
  { value: 'Reciprocating Compressors', label: 'Reciprocating Compressors' },
  { value: 'VRF / DC Inverter', label: 'VRF / Inverter Compressors' },
];

export default function NameplateMatchingSection() {
  const router = useRouter();
  const [modelQuery, setModelQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.finder-animate',
        { y: 10 },
        {
          y: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleFinderSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (modelQuery.trim()) params.set('search', modelQuery.trim());
    if (selectedCategory) params.set('category', selectedCategory);
    const qs = params.toString();
    router.push(`/products${qs ? `?${qs}` : ''}`);
  };

  return (
    <>
      <section
        id="nameplate-matching"
        ref={sectionRef}
        className="py-10 md:py-18 lg:py-20 bg-[#F8F8F6] border-b border-slate-200/90"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile V2 Interaction Header (< 768px) */}
          <div className="md:hidden mb-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#0E4B75] mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E4B75]" />
              <span>Compressor Finder</span>
            </div>
            <h2 className="text-[22px] font-extrabold text-[#0A1E36] tracking-tight leading-tight">
              Search Model Code or Upload Nameplate
            </h2>
          </div>

          {/* Desktop/Tablet Section Header (>= 768px) */}
          <div className="hidden md:block finder-animate max-w-3xl mb-8 sm:mb-10">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0E4B75] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E4B75]" />
              <span>Compressor Finder &amp; Model Matching</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1E36] tracking-tight">
              Find by Model Code or Match From a Nameplate
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Search our catalogue by model number, manufacturer, or refrigerant — or send a nameplate photograph so our Mumbai desk can verify voltage, displacement, and mounting compatibility.
            </p>
          </div>

          {/* Two-Column Action Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* Left: Interactive Catalogue Finder (7 cols) */}
            <div className="finder-animate lg:col-span-7 bg-white border border-slate-200/90 rounded-xl p-5 sm:p-7 shadow-xs flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <h3 className="text-base sm:text-lg font-bold text-[#0A1E36]">
                    Search Catalogue by Model or Type
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    Instant Filter
                  </span>
                </div>

                <form onSubmit={handleFinderSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-7 relative">
                      <label htmlFor="finder-model-input" className="sr-only">
                        Model number, brand, or refrigerant
                      </label>
                      <Search
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      />
                      <input
                        id="finder-model-input"
                        type="text"
                        value={modelQuery}
                        onChange={(e) => setModelQuery(e.target.value)}
                        placeholder="e.g. ZR72, JT160, SM110, Copeland, R410A..."
                        className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 bg-[#F8F8F6] border border-slate-300 rounded-md text-sm text-[#0A1E36] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15 transition-all"
                      />
                    </div>

                    <div className="sm:col-span-5">
                      <label htmlFor="finder-category-select" className="sr-only">
                        Compressor category
                      </label>
                      <select
                        id="finder-category-select"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full min-h-[46px] px-3 py-2.5 bg-[#F8F8F6] border border-slate-300 rounded-md text-sm text-[#0A1E36] font-medium focus:outline-none focus:bg-white focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15 cursor-pointer transition-all"
                      >
                        {QUICK_CATEGORIES.map((cat) => (
                          <option key={cat.label} value={cat.value}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-slate-500">
                      Common searches:{' '}
                      <button
                        type="button"
                        onClick={() => setModelQuery('Copeland')}
                        className="font-mono text-[#0E4B75] hover:underline cursor-pointer"
                      >
                        Copeland
                      </button>
                      {' · '}
                      <button
                        type="button"
                        onClick={() => setModelQuery('Danfoss')}
                        className="font-mono text-[#0E4B75] hover:underline cursor-pointer"
                      >
                        Danfoss
                      </button>
                      {' · '}
                      <button
                        type="button"
                        onClick={() => setModelQuery('Daikin')}
                        className="font-mono text-[#0E4B75] hover:underline cursor-pointer"
                      >
                        Daikin
                      </button>
                    </p>

                    <button
                      type="submit"
                      className="min-h-[44px] px-5 py-2.5 rounded-md bg-[#0E4B75] hover:bg-[#093757] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                    >
                      <span>Search Catalogue</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </form>
              </div>

              {/* Compact Matching Checklist (balances card height on desktop) */}
              <div className="hidden md:grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-[11px] text-slate-600">
                <div className="bg-[#F8F8F6] border border-slate-200/70 rounded-lg px-3 py-2.5">
                  <span className="font-mono font-bold text-[#0A1E36] block">01 · Model Code</span>
                  <span className="text-slate-500 block mt-0.5">Search prefix or suffix</span>
                </div>
                <div className="bg-[#F8F8F6] border border-slate-200/70 rounded-lg px-3 py-2.5">
                  <span className="font-mono font-bold text-[#0A1E36] block">02 · Electrical</span>
                  <span className="text-slate-500 block mt-0.5">Confirm voltage &amp; phase</span>
                </div>
                <div className="bg-[#F8F8F6] border border-slate-200/70 rounded-lg px-3 py-2.5">
                  <span className="font-mono font-bold text-[#0A1E36] block">03 · Nameplate</span>
                  <span className="text-slate-500 block mt-0.5">Verify refrigerant &amp; oil</span>
                </div>
              </div>
            </div>

            {/* Right: Upload Nameplate / Uncertain Model Desk (5 cols) */}
            <div className="finder-animate relative z-10 isolate lg:col-span-5 bg-[#0A1E36] text-white rounded-xl p-5 sm:p-7 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-widest text-sky-300">
                  Unsure of the Exact Model?
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  Upload a Nameplate Photo for Technical Verification
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Share a clear photo of the metal tag or label on your compressor shell. Our Mumbai desk confirms model suffix, phase, voltage, and refrigerant match.
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-white/10 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setIsQuoteOpen(true)}
                  className="w-full min-h-[46px] px-5 py-2.5 rounded-md bg-white hover:bg-slate-100 text-[#0A1E36] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Camera size={16} className="text-[#0E4B75]" />
                  <span>Upload Nameplate Photo</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={COMPANY_DETAILS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-3 py-2 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp Desk</span>
                  </a>
                  <a
                    href={COMPANY_DETAILS.primaryTel}
                    className="min-h-[42px] px-3 py-2 rounded-md bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Phone size={14} />
                    <span>Call Mumbai Desk</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultModel={modelQuery}
      />
    </>
  );
}
