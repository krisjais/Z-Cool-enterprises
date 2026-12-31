'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Camera, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import QuoteModal from '../ui/QuoteModal';
import { PRODUCTS_CATALOG } from '@/data/products';
import { resolveImageUrl, isCatalogueReviewModeActive, matchesReviewMode } from '@/lib/api';
import { getVerifiedDocumentInfo } from '@/lib/datasheetVerification';
import { gsap } from '@/lib/gsap';

// Select 6 representative featured models from PRODUCTS_CATALOG that have crisp high-resolution imagery
const FEATURED_IDS = [
  'danfoss-sm110s4ea',
  'copeland-zr48k3-tfd',
  'copeland-zr108kc-tfd',
  'lg-qp376p',
  'mitsubishi-tnb306fpnmt',
  'danfoss-mtz64-4vi',
];

export default function FeaturedModelsSection() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const sectionRef = useRef(null);
  const mobileModelsRailRef = useRef(null);

  const scrollModelsRail = (dir) => {
    const el = mobileModelsRailRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  const activeCatalog = isCatalogueReviewModeActive()
    ? PRODUCTS_CATALOG.filter(matchesReviewMode)
    : PRODUCTS_CATALOG;

  const featuredProducts = FEATURED_IDS
    .map((id) => activeCatalog.find((p) => p.id === id))
    .filter(Boolean);

  // Fallback to active catalogue items if review mode filters out default IDs
  const displayProducts =
    featuredProducts.length > 0
      ? featuredProducts
      : activeCatalog.slice(0, 6);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.featured-card-reveal',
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

  const handleEnquire = (product) => {
    setSelectedProduct(product);
    setIsQuoteOpen(true);
  };

  return (
    <>
      <section
        id="featured-models"
        ref={sectionRef}
        className="py-10 md:py-18 lg:py-22 bg-[#F8F8F6] border-b border-slate-200/90"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0E4B75] mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0E4B75]" />
                <span>Featured Compressor Models</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1E36] tracking-tight">
                Verified Catalogue References
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
                Commonly requested commercial HVAC and refrigeration models from our active catalogue. Confirm final suffix and compatibility with our technical desk.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4B75] hover:text-[#093757] self-start sm:self-end transition-colors shrink-0"
            >
              <span>Browse All {activeCatalog.length} Models</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Mobile V2: Industrial Product Showroom (< 768px) */}
          <div className="md:hidden space-y-5">
            {displayProducts[0] && (() => {
              const lead = displayProducts[0];
              const leadImg = Array.isArray(lead.images) && lead.images[0] ? resolveImageUrl(lead.images[0]) : '/ac_compressor.webp';
              const leadSpecs = Array.isArray(lead.keySpecs) && lead.keySpecs.length > 0
                ? lead.keySpecs.slice(0, 2)
                : [
                    { label: 'Capacity', value: lead.coolingCapacity || lead.displacement },
                    { label: 'Electrical', value: lead.voltage },
                  ];

              return (
                <article className="featured-card-reveal bg-white border border-slate-200/95 rounded-xl overflow-hidden shadow-sm">
                  <div className="px-4 py-2.5 bg-[#0A1E36] text-white flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
                      Spotlight · {lead.brand}
                    </span>
                    <span className="font-mono text-[10px] text-white/85 bg-white/10 px-2 py-0.5 rounded truncate">
                      {lead.category}
                    </span>
                  </div>

                  <Link
                    href={`/products/${lead.id}`}
                    className="block bg-white p-5 flex items-center justify-center border-b border-slate-100"
                    aria-label={`View ${lead.name}`}
                  >
                    <img
                      src={leadImg}
                      alt={`${lead.brand} ${lead.modelNumber || lead.code}`}
                      className="h-44 w-auto object-contain select-none"
                      width={220}
                      height={176}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>

                  <div className="p-4 space-y-3">
                    <div>
                      <div className="font-mono text-xs font-bold text-[#0E4B75]">
                        {lead.modelNumber || lead.code}
                      </div>
                      <h3 className="text-base font-bold text-[#0A1E36] leading-snug mt-0.5">
                        <Link href={`/products/${lead.id}`}>{lead.name}</Link>
                      </h3>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                      {leadSpecs.map((spec, idx) => (
                        <div key={idx} className="flex items-start justify-between gap-3 py-0.5">
                          <span className="text-slate-500 shrink-0">{spec.label}</span>
                          <span className="font-mono text-[11px] font-medium text-[#0A1E36] text-right">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                      {lead.refrigerant && (
                        <div className="flex items-start justify-between gap-3 py-0.5">
                          <span className="text-slate-500 shrink-0">Refrigerant</span>
                          <span className="font-mono text-[11px] font-medium text-[#0A1E36] text-right">
                            {lead.refrigerant}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pt-1 grid grid-cols-2 gap-2.5">
                      <Link
                        href={`/products/${lead.id}`}
                        className="min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-[#0A1E36] text-xs font-semibold flex items-center justify-center"
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEnquire(lead)}
                        className="min-h-[42px] px-3 py-2 rounded-lg bg-[#0E4B75] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Camera size={13} />
                        <span>Request Quote</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })()}

            {displayProducts.length > 1 && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 font-medium">
                    Swipe More Models · {displayProducts.length - 1} Units
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollModelsRail(-1)}
                      aria-label="Previous featured model"
                      className="w-9 h-9 rounded-md border border-slate-200 bg-white text-[#0A1E36] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollModelsRail(1)}
                      aria-label="Next featured model"
                      className="w-9 h-9 rounded-md border border-slate-200 bg-white text-[#0A1E36] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
                <div
                  ref={mobileModelsRailRef}
                  role="region"
                  aria-label="Additional Featured Compressors"
                  tabIndex={0}
                  className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-pl-4 -mx-4 px-4 pb-2 no-scrollbar"
                >
                  {displayProducts.slice(1).map((product) => {
                    const rawImg = Array.isArray(product.images) && product.images[0] ? resolveImageUrl(product.images[0]) : '/ac_compressor.webp';
                    const specs = Array.isArray(product.keySpecs) && product.keySpecs.length > 0
                      ? product.keySpecs.slice(0, 2)
                      : [
                          { label: 'Capacity', value: product.coolingCapacity || product.displacement },
                          { label: 'Electrical', value: product.voltage },
                        ];

                    return (
                      <article
                        key={`mob-${product.id}`}
                        className="shrink-0 w-[78vw] max-w-[292px] snap-start bg-white border border-slate-200/95 rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs"
                      >
                        <div>
                          <div className="px-3.5 py-2 bg-[#FAF9F6] border-b border-slate-200/80 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A1E36]">
                              {product.brand}
                            </span>
                            <span className="font-mono text-[9.5px] text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded truncate">
                              {product.category}
                            </span>
                          </div>

                          <Link
                            href={`/products/${product.id}`}
                            className="block h-36 bg-white p-4 flex items-center justify-center border-b border-slate-100"
                            aria-label={`View ${product.name}`}
                          >
                            <img
                              src={rawImg}
                              alt={`${product.brand} ${product.modelNumber || product.code}`}
                              className="max-h-[116px] w-auto object-contain select-none"
                              width={160}
                              height={120}
                              loading="lazy"
                              decoding="async"
                            />
                          </Link>

                          <div className="p-3.5 space-y-2">
                            <div>
                              <div className="font-mono text-[11px] font-bold text-[#0E4B75]">
                                {product.modelNumber || product.code}
                              </div>
                              <h3 className="text-sm font-bold text-[#0A1E36] leading-snug line-clamp-2 mt-0.5">
                                <Link href={`/products/${product.id}`}>{product.name}</Link>
                              </h3>
                            </div>

                            <div className="space-y-1 pt-1.5 border-t border-slate-100 text-[11px]">
                              {specs.map((spec, idx) => (
                                <div key={idx} className="flex items-start justify-between gap-2">
                                  <span className="text-slate-500 shrink-0">{spec.label}</span>
                                  <span className="font-mono text-[10.5px] font-medium text-[#0A1E36] text-right truncate">
                                    {spec.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="px-3.5 pb-3.5 pt-1 grid grid-cols-2 gap-2">
                          <Link
                            href={`/products/${product.id}`}
                            className="min-h-[38px] px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-[#0A1E36] text-[11px] font-semibold flex items-center justify-center"
                          >
                            View Details
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleEnquire(product)}
                            className="min-h-[38px] px-2.5 py-1.5 rounded-md bg-[#0E4B75] text-white text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Camera size={12} />
                            <span>Quote</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Desktop & Tablet Product Grid (>= 768px) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {displayProducts.map((product) => {
              const rawImg = Array.isArray(product.images) && product.images[0] ? resolveImageUrl(product.images[0]) : '/ac_compressor.webp';
              const specs = Array.isArray(product.keySpecs) && product.keySpecs.length > 0
                ? product.keySpecs.slice(0, 2)
                : [
                    { label: 'Capacity', value: product.coolingCapacity || product.displacement },
                    { label: 'Electrical', value: product.voltage },
                  ];

              return (
                <article
                  key={product.id}
                  className="featured-card-reveal group bg-white border border-slate-200/90 hover:border-[#0E4B75]/45 rounded-xl overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-all duration-200"
                >
                  <div>
                    {/* Card Top Metadata Bar */}
                    <div className="px-4 py-2.5 bg-[#FAF9F6] border-b border-slate-200/80 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A1E36]">
                        {product.brand}
                      </span>
                      <span className="font-mono text-[10px] font-medium text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded truncate">
                        {product.category}
                      </span>
                    </div>

                    {/* Image Stage */}
                    <Link
                      href={`/products/${product.id}`}
                      className="block relative h-48 bg-white p-5 flex items-center justify-center border-b border-slate-100"
                      aria-label={`View ${product.name}`}
                    >
                      <img
                        src={rawImg}
                        alt={`${product.brand} ${product.modelNumber || product.code}`}
                        className="max-h-[152px] w-auto object-contain group-hover:scale-[1.03] transition-transform duration-300 select-none"
                        width={200}
                        height={160}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>

                    {/* Model & Specs */}
                    <div className="p-5 space-y-3">
                      <div>
                        <div className="font-mono text-xs font-bold text-[#0E4B75]">
                          {product.modelNumber || product.code}
                        </div>
                        <h3 className="text-base font-bold text-[#0A1E36] leading-snug mt-0.5 line-clamp-2">
                          <Link href={`/products/${product.id}`} className="hover:text-[#0E4B75] transition-colors">
                            {product.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          {product.type || product.category}
                        </p>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                        {specs.map((spec, idx) => (
                          <div key={idx} className="flex items-start justify-between gap-3 py-0.5">
                            <span className="text-slate-500 shrink-0">{spec.label}</span>
                            <span className="font-mono text-[11px] font-medium text-[#0A1E36] text-right">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                        {product.refrigerant && (
                          <div className="flex items-start justify-between gap-3 py-0.5">
                            <span className="text-slate-500 shrink-0">Refrigerant</span>
                            <span className="font-mono text-[11px] font-medium text-[#0A1E36] text-right">
                              {product.refrigerant}
                            </span>
                          </div>
                        )}
                      </div>

                      {(() => {
                        const docInfo = getVerifiedDocumentInfo(product);
                        return (
                          <div
                            className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded border ${
                              docInfo.type === 'exact-model'
                                ? 'text-[#15803D] bg-[#F0FDF4] border-emerald-200'
                                : docInfo.type === 'family-catalogue'
                                ? 'text-[#0E4B75] bg-sky-50 border-sky-200'
                                : 'text-slate-600 bg-slate-50 border-slate-200'
                            }`}
                          >
                            <FileText size={12} />
                            <span>{docInfo.badgeLabel}</span>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-5 pb-5 pt-2 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/products/${product.id}`}
                      className="min-h-[42px] px-3 py-2 rounded-md border border-slate-300 hover:border-[#0E4B75] bg-white hover:bg-slate-50 text-[#0A1E36] text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>View Details</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleEnquire(product)}
                      className="min-h-[42px] px-3 py-2 rounded-md bg-[#0E4B75] hover:bg-[#093757] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Camera size={13} />
                      <span>Request Quote</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialProduct={selectedProduct}
      />
    </>
  );
}
