'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Camera, ArrowRight, ShieldCheck, MapPin, Wrench, Layers } from 'lucide-react';
import QuoteModal from '../ui/QuoteModal';
import { gsap } from '@/lib/gsap';

export default function HeroSection() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-reveal',
        { y: 14 },
        { y: 0, duration: 0.55, stagger: 0.06, clearProps: 'transform' }
      ).fromTo(
        '.hero-stage',
        { y: 18, scale: 0.985 },
        { y: 0, scale: 1, duration: 0.6, clearProps: 'transform' },
        '-=0.4'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={heroRef}
        className="relative bg-[#F8F8F6] text-[#0F172A] md:pt-12 md:pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200/90 overflow-hidden"
      >
        {/* ════════════════════════════════════════════════════════════════════
            MOBILE V2 HERO COMPOSITION (< 768px) — IMMERSIVE PRODUCT + OVERLAP
           ════════════════════════════════════════════════════════════════════ */}
        <div className="md:hidden relative pb-7">
          {/* 1. Full-width Navy / Blueprint Technical Product Stage */}
          <div className="relative bg-[#0A1E36] text-white pt-4 pb-11 px-4 overflow-hidden">
            {/* Blueprint Grid & Radial Steel Glow */}
            <div className="absolute inset-0 architectural-grid-dark opacity-50 pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(56,189,248,0.16) 0%, rgba(10,30,54,0) 68%)',
              }}
            />

            {/* Top Technical Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200 truncate">
                  Commercial Scroll Architecture
                </span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/90 bg-white/10 border border-white/15 px-2 py-0.5 rounded shrink-0">
                Representative Unit
              </span>
            </div>

            {/* Product Visual with Engineering Registration Marks */}
            <div className="hero-stage relative z-10 mt-3 rounded-lg bg-gradient-to-b from-white/[0.97] to-slate-100/[0.97] border border-white/20 px-4 pt-5 pb-3 flex flex-col items-center justify-center shadow-inner">
              <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#0E4B75]/35 pointer-events-none" aria-hidden="true" />
              <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#0E4B75]/35 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#0E4B75]/35 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#0E4B75]/35 pointer-events-none" aria-hidden="true" />

              <img
                src="/ac_compressor.webp"
                alt="Representative Commercial Scroll Compressor Unit"
                className="h-[190px] min-[375px]:h-[210px] w-auto object-contain select-none relative z-10 drop-shadow-sm"
                width={320}
                height={370}
                loading="eager"
                fetchPriority="high"
              />
              <div className="w-28 h-1.5 bg-slate-900/15 rounded-full blur-[2px] mt-1 pointer-events-none" />

              <p className="mt-2.5 text-[10px] font-mono text-slate-600 text-center leading-snug">
                Representative unit — confirm exact model &amp; suffix by nameplate.
              </p>
            </div>
          </div>

          {/* 2. Overlapping Editorial Content Panel */}
          <div className="relative z-20 -mt-6 mx-3.5 bg-white rounded-xl border border-slate-200/95 shadow-lg p-5 space-y-4">
            <div className="hero-reveal flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E4B75] shrink-0" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#0E4B75]">
                Mumbai Technical Desk · India
              </span>
            </div>

            <h1 className="hero-reveal text-[26px] min-[375px]:text-[29px] min-[414px]:text-[31px] font-extrabold text-[#0A1E36] tracking-[-0.025em] leading-[1.1] max-w-[17ch]">
              Find the Right Compressor.{' '}
              <span className="text-[#0E4B75]">Without the Guesswork.</span>
            </h1>

            <p className="hero-reveal text-[13.5px] text-slate-600 leading-relaxed">
              Verified model matching and industrial HVAC compressor sourcing for commercial cooling systems across India.
            </p>

            {/* 3. Full-width Dominant + Secondary CTAs */}
            <div className="hero-reveal space-y-2.5 pt-0.5">
              <Link
                href="/products"
                className="min-h-[48px] w-full px-5 py-3 rounded-lg bg-[#0E4B75] hover:bg-[#093757] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors active:scale-[0.99]"
              >
                <span>Browse Compressors</span>
                <ArrowRight size={16} />
              </Link>

              <button
                type="button"
                onClick={() => setIsQuoteOpen(true)}
                className="min-h-[46px] w-full px-5 py-2.5 rounded-lg bg-[#F8F8F6] hover:bg-slate-100 text-[#0A1E36] text-sm font-semibold border border-slate-300 flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-[0.99]"
              >
                <Camera size={16} className="text-[#0E4B75] shrink-0" />
                <span>Submit Nameplate Photo</span>
              </button>
            </div>

            {/* 4. Compact Integrated Technical Micro-Information */}
            <div className="hero-reveal pt-3.5 border-t border-slate-200/80 space-y-2">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0A1E36]">
                Scroll · Rotary · Reciprocating · VRF
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                <span>Mumbai Technical Desk</span>
                <span aria-hidden="true">·</span>
                <span>Multi-brand sourcing</span>
                <span aria-hidden="true">·</span>
                <span>Model &amp; nameplate matching</span>
              </div>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════════
            DESKTOP & TABLET HERO (>= 768px) — APPROVED BASELINE
           ════════════════════════════════════════════════════════════════════ */}
        <div className="hidden md:block relative">
        {/* Subtle Architectural Blueprint Grid */}
        <div className="absolute inset-0 pointer-events-none architectural-grid opacity-75" />

        {/* Subtle Top-Right Technical Accent Wash */}
        <div
          className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full pointer-events-none opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(14,75,117,0.08) 0%, rgba(14,75,117,0) 70%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* ── LEFT COLUMN: EDITORIAL COPY & ACTIONS (7 cols) ── */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">

              {/* 1. Compact Engineering Eyebrow Label */}
              <div className="hero-reveal inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-white border border-slate-200/90 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#0E4B75] shrink-0" />
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#0A1E36]">
                  Mumbai Technical Desk · Commercial HVAC Sourcing
                </span>
              </div>

              {/* 2. Large Editorial Headline */}
              <h1 className="hero-reveal text-[32px] min-[375px]:text-[36px] sm:text-5xl lg:text-[54px] font-extrabold text-[#0A1E36] tracking-[-0.03em] leading-[1.08]">
                The Right Compressor.{' '}
                <span className="text-[#0E4B75] block sm:inline">
                  Matched to Your System.
                </span>
              </h1>

              {/* 3. Clear Supporting Copy */}
              <p className="hero-reveal text-slate-600 text-[15px] sm:text-lg leading-relaxed max-w-xl font-normal">
                B2B sourcing of refurbished and replacement scroll, rotary, reciprocating, and VRF compressors for commercial air conditioning, chillers, and refrigeration plants across India.
              </p>

              {/* 4 & 5. Primary & Secondary CTAs (Full-width stack on mobile, inline on sm+) */}
              <div className="hero-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/products"
                  className="min-h-[48px] px-6 py-3 rounded-md bg-[#0E4B75] hover:bg-[#093757] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors active:scale-[0.99] w-full sm:w-auto whitespace-nowrap"
                >
                  <span>Browse Compressors</span>
                  <ArrowRight size={16} />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsQuoteOpen(true)}
                  className="min-h-[48px] px-5 py-3 rounded-md bg-white hover:bg-slate-50 text-[#0A1E36] text-sm font-semibold border border-slate-300 hover:border-[#0E4B75]/50 flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer active:scale-[0.99] w-full sm:w-auto whitespace-nowrap"
                >
                  <Camera size={16} className="text-[#0E4B75] shrink-0" />
                  <span>Submit Nameplate</span>
                </button>
              </div>

              {/* Desktop Inline Technical Spec Footnote */}
              <div className="hero-reveal hidden lg:flex items-center gap-6 pt-3 border-t border-slate-200/80 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Layers size={14} className="text-[#0E4B75]" />
                  <span>Scroll · Rotary · Reciprocating · VRF</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wrench size={14} className="text-[#0E4B75]" />
                  <span>Voltage, Displacement &amp; Footprint Check</span>
                </div>
              </div>

            </div>

            {/* ── RIGHT COLUMN: INTENTIONAL PRODUCT STAGE (5 cols) ── */}
            <div className="lg:col-span-5 hero-stage">
              <div className="relative bg-white rounded-xl border border-slate-200/90 shadow-md overflow-hidden">

                {/* Technical Stage Header Bar */}
                <div className="px-4 sm:px-5 py-3 bg-[#0A1E36] text-white flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider truncate">
                      Commercial Scroll Architecture
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-sky-200 bg-white/10 px-2 py-0.5 rounded shrink-0">
                    Representative Unit
                  </span>
                </div>

                {/* Framed Product Stage with Corner Registration Marks */}
                <div className="relative p-6 sm:p-8 bg-gradient-to-b from-[#FAF9F6] to-white flex flex-col items-center justify-center min-h-[260px] sm:min-h-[340px]">
                  {/* Subtle Corner Registration Hairlines */}
                  <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-slate-300 pointer-events-none" aria-hidden="true" />
                  <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-slate-300 pointer-events-none" aria-hidden="true" />
                  <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-slate-300 pointer-events-none" aria-hidden="true" />
                  <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-slate-300 pointer-events-none" aria-hidden="true" />

                  <img
                    src="/ac_compressor.webp"
                    alt="Representative Commercial Scroll Compressor Unit"
                    className="max-h-[220px] sm:max-h-[290px] w-auto object-contain select-none relative z-10 drop-shadow-sm"
                    width={380}
                    height={440}
                    loading="eager"
                    fetchPriority="high"
                  />

                  {/* Subtle Ground Shadow */}
                  <div className="w-36 sm:w-44 h-2 bg-slate-900/10 rounded-full blur-[3px] mt-2 pointer-events-none" />
                </div>

                {/* Honest Caption & Quick Action */}
                <div className="px-4 sm:px-5 py-3.5 bg-slate-50/90 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Representative compressor image — confirm exact model and suffix by nameplate.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsQuoteOpen(true)}
                    className="text-xs font-semibold text-[#0E4B75] hover:text-[#093757] inline-flex items-center gap-1 shrink-0 cursor-pointer self-start sm:self-center"
                  >
                    <span>Match Model</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

              </div>

              {/* Mobile Compact Sourcing Indicators (Step 7 of Mobile Hero) */}
              <div className="grid grid-cols-2 gap-2 mt-3 lg:hidden">
                <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-slate-200/90 text-[11px] font-medium text-slate-700">
                  <MapPin size={13} className="text-[#0E4B75] shrink-0" />
                  <span className="truncate">Mumbai Technical Desk</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-slate-200/90 text-[11px] font-medium text-slate-700">
                  <ShieldCheck size={13} className="text-[#0E4B75] shrink-0" />
                  <span className="truncate">Nameplate Verified</span>
                </div>
              </div>
            </div>

          </div>
        </div>
        </div>
      </section>

      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </>
  );
}
