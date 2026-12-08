'use client';

import React, { useEffect, useRef } from 'react';
import { MapPin, Layers, Camera, Building2 } from 'lucide-react';
import { gsap } from '@/lib/gsap';

const TRUST_ITEMS = [
  {
    icon: MapPin,
    label: 'Mumbai Technical Desk',
    detail: 'Dharavi, Mumbai operations & dispatch',
  },
  {
    icon: Layers,
    label: 'Multi-Brand Compressor Sourcing',
    detail: 'Copeland, Daikin, Danfoss, LG, Mitsubishi & more',
  },
  {
    icon: Camera,
    label: 'Model & Nameplate Matching',
    detail: 'Displacement, voltage & mounting check',
  },
  {
    icon: Building2,
    label: 'Commercial HVAC & Refrigeration',
    detail: 'Chillers, package units, VRF & cold rooms',
  },
];

export default function TrustStripSection() {
  const stripRef = useRef(null);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.trust-item',
        { y: 8 },
        {
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, stripRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stripRef}
      aria-label="Core Sourcing Capabilities"
      className="bg-white border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile V2: Compact 2x2 Technical Feature Grid */}
        <div className="md:hidden grid grid-cols-2 border-x border-slate-200/70">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isTopRow = idx < 2;
            const isLeftCol = idx % 2 === 0;
            return (
              <div
                key={item.label}
                className={`trust-item p-3.5 flex flex-col gap-1.5 ${
                  isTopRow ? 'border-b border-slate-200/80' : ''
                } ${isLeftCol ? 'border-r border-slate-200/80' : ''}`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-[#EAF2F8] text-[#0E4B75] flex items-center justify-center shrink-0">
                    <Icon size={13} />
                  </div>
                  <span className="text-[11px] font-bold text-[#0A1E36] leading-tight">
                    {item.label}
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-500 leading-snug">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Desktop & Tablet (Approved >= 768px) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="trust-item py-4 sm:py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-md bg-[#EAF2F8] text-[#0E4B75] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13px] font-bold text-[#0A1E36] leading-snug">
                    {item.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                    {item.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
