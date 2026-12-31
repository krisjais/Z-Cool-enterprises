'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from '@/lib/gsap';

const CATEGORIES = [
  {
    id: 'scroll',
    index: '01',
    type: 'Scroll Compressors',
    slug: 'Scroll Compressors',
    desc: 'High-efficiency orbital scroll units for commercial ducted splits, package units, and water chillers.',
    brands: 'Copeland, Daikin, Danfoss',
    image: '/ac_compressor.webp',
    alt: 'Representative Commercial Scroll Compressor',
  },
  {
    id: 'rotary',
    index: '02',
    type: 'Rotary Compressors',
    slug: 'Rotary Compressors',
    desc: 'Compact single and twin rotary compressors for commercial split systems, ceiling cassettes, and modular cooling.',
    brands: 'LG Commercial, Highly, GMCC, Mitsubishi',
    image: '/ac_compressor_2.webp',
    alt: 'Representative Commercial Rotary Compressor',
  },
  {
    id: 'reciprocating',
    index: '03',
    type: 'Reciprocating Compressors',
    slug: 'Reciprocating Compressors',
    desc: 'Heavy-duty piston compressors engineered for cold storage rooms, deep freezers, and industrial refrigeration.',
    brands: 'Danfoss Maneurop, Copeland, Bitzer, Tecumseh',
    image: '/ac_compressor_3.webp',
    alt: 'Representative Reciprocating Compressor',
  },
  {
    id: 'vrf',
    index: '04',
    type: 'VRF / Inverter Compressors',
    slug: 'VRF / DC Inverter',
    desc: 'Variable-speed DC inverter scroll and twin-rotary compressors for multi-zone VRV/VRF outdoor condensing units.',
    brands: 'Daikin VRV, Mitsubishi Electric, LG Multi-V',
    image: '/products/airconditionercompressor-source/lg/lg-vrv-air-conditioner-compressor-500x500-1fbb47a7.webp',
    alt: 'Representative VRF Inverter Compressor',
  },
];

export default function CompressorCategoriesSection() {
  const sectionRef = useRef(null);
  const mobileRailRef = useRef(null);

  const scrollMobileRail = (dir) => {
    const el = mobileRailRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 290, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cat-card-reveal',
        { y: 12 },
        {
          y: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="py-10 md:py-18 lg:py-22 bg-white border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0E4B75] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E4B75]" />
              <span>Compressor Categories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1E36] tracking-tight">
              Sourced by Engineering Architecture
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Explore replacement and refurbished compressors across four primary commercial air conditioning and refrigeration mechanisms.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4B75] hover:text-[#093757] self-start sm:self-end transition-colors shrink-0"
          >
            <span>Full Catalogue</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile V2: Swipeable Category Showcase (< 768px) */}
        <div className="md:hidden">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 font-medium">
              Swipe Architectures · 01 — 04
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollMobileRail(-1)}
                aria-label="Previous compressor category"
                className="w-9 h-9 rounded-md border border-slate-200 bg-[#F8F8F6] hover:bg-white text-[#0A1E36] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileRail(1)}
                aria-label="Next compressor category"
                className="w-9 h-9 rounded-md border border-slate-200 bg-[#F8F8F6] hover:bg-white text-[#0A1E36] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div
            ref={mobileRailRef}
            role="region"
            aria-label="Compressor Architectures"
            tabIndex={0}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pb-3 no-scrollbar"
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={`mob-${cat.id}`}
                href={`/products?category=${encodeURIComponent(cat.slug)}`}
                className="cat-card-reveal shrink-0 w-[80vw] max-w-[305px] snap-start bg-[#F8F8F6] border border-slate-200/95 rounded-xl overflow-hidden flex flex-col shadow-xs active:scale-[0.99] transition-transform"
              >
                {/* Top Dark Index Strip + Large Image Stage */}
                <div className="bg-[#0A1E36] text-white px-4 py-2.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold tracking-widest text-sky-300">
                    ARCH {cat.index}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
                    {cat.type.replace(' Compressors', '')}
                  </span>
                </div>

                <div className="bg-white p-5 flex items-center justify-center border-b border-slate-200/80 relative">
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    className="h-36 w-auto object-contain select-none"
                    width={170}
                    height={170}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="p-4 flex flex-col justify-between flex-grow space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-[#0A1E36]">
                      {cat.type}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed mt-1 line-clamp-2">
                      {cat.desc}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-2 truncate">
                      <span className="font-semibold text-slate-700">Brands:</span> {cat.brands}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#0E4B75]">
                    <span>Browse {cat.type.replace(' Compressors', '')}</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop & Tablet Editorial 2x2 Grid (>= 768px) */}
        <div className="hidden md:grid md:grid-cols-2 gap-5 lg:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${encodeURIComponent(cat.slug)}`}
              className="cat-card-reveal group bg-[#F8F8F6] hover:bg-white border border-slate-200/90 hover:border-[#0E4B75]/45 rounded-xl overflow-hidden flex flex-col sm:flex-row transition-all duration-200 shadow-2xs hover:shadow-md"
            >
              {/* Visual Stage */}
              <div className="sm:w-44 lg:w-48 bg-white border-b sm:border-b-0 sm:border-r border-slate-200/80 p-5 flex items-center justify-center shrink-0 relative">
                <span className="absolute top-3 left-3 font-mono text-[10px] font-bold text-slate-400">
                  {cat.index}
                </span>
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="h-32 sm:h-36 w-auto object-contain group-hover:scale-[1.04] transition-transform duration-300 select-none"
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow">
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A1E36] group-hover:text-[#0E4B75] transition-colors">
                    {cat.type}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {cat.desc}
                  </p>
                  <div className="text-xs text-slate-500 pt-1">
                    <span className="font-semibold text-slate-700">Brands:</span> {cat.brands}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0E4B75]">
                  <span>Browse {cat.type}</span>
                  <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
