'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Building2, Factory, Snowflake, Layers, ArrowRight } from 'lucide-react';
import { gsap } from '@/lib/gsap';

const APPLICATIONS = [
  {
    icon: Building2,
    tag: 'COMMERCIAL HVAC',
    title: 'Commercial Air Conditioning',
    desc: 'Scroll and rotary replacement compressors for office buildings, retail complexes, packaged rooftop units, and central ducted splits.',
    image: '/ac_compressor.webp',
    href: '/products?category=Scroll%20Compressors',
  },
  {
    icon: Factory,
    tag: 'PROCESS COOLING',
    title: 'Chillers & Process Cooling',
    desc: 'High-capacity multi-circuit scroll and semi-hermetic compressors for water-cooled chillers, plastic molding, and industrial process plants.',
    image: '/products/airconditionercompressor-source/copeland/cr30-2-ton-emerson-copeland-compressor-500x500-b816c9c2.webp',
    href: '/products?category=Scroll%20Compressors',
  },
  {
    icon: Snowflake,
    tag: 'COLD CHAIN',
    title: 'Cold Storage & Refrigeration',
    desc: 'Heavy-duty reciprocating piston compressors for walk-in cold rooms, dairy storage, food processing, and low-temperature freezers.',
    image: '/ac_compressor_3.webp',
    href: '/products?category=Reciprocating%20Compressors',
  },
  {
    icon: Layers,
    tag: 'MULTI-ZONE INVERTER',
    title: 'VRF / VRV HVAC Systems',
    desc: 'Variable-speed DC inverter scroll and twin-rotary compressors for commercial VRF/VRV outdoor condensing units.',
    image: '/products/airconditionercompressor-source/lg/lg-vrv-air-conditioner-compressor-500x500-1fbb47a7.webp',
    href: '/products?category=VRF%20%2F%20DC%20Inverter',
  },
];

export default function ApplicationsSection() {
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
        '.app-card-reveal',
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
      id="applications"
      ref={sectionRef}
      className="py-10 md:py-18 lg:py-22 bg-[#F1F0EC] border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0E4B75] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E4B75]" />
              <span>Commercial Applications</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1E36] tracking-tight">
              Built for Commercial &amp; Industrial Cooling Systems
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Replacement compressors matched for contractors, facility maintenance teams, and industrial plant operators across India.
            </p>
          </div>

          <Link
            href="/applications"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4B75] hover:text-[#093757] self-start sm:self-end transition-colors shrink-0"
          >
            <span>All Applications</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile V2: Image-Led Asymmetric Applications Layout (< 768px) */}
        <div className="md:hidden space-y-3.5">
          {APPLICATIONS[0] && (() => {
            const lead = APPLICATIONS[0];
            const LeadIcon = lead.icon;
            return (
              <Link
                href={lead.href}
                className="app-card-reveal block bg-white border border-slate-200/95 rounded-xl overflow-hidden shadow-xs"
              >
                <div className="bg-[#0A1E36] text-white px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LeadIcon size={14} className="text-sky-300" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200">
                      {lead.tag}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-white/75">Primary Sector</span>
                </div>

                <div className="grid grid-cols-12 items-center bg-[#FAF9F6] border-b border-slate-200/80">
                  <div className="col-span-7 p-4">
                    <h3 className="text-base font-bold text-[#0A1E36] leading-snug">
                      {lead.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                      {lead.desc}
                    </p>
                  </div>
                  <div className="col-span-5 p-3 bg-white flex items-center justify-center h-full border-l border-slate-200/70">
                    <img
                      src={lead.image}
                      alt={lead.title}
                      className="h-28 w-auto object-contain select-none"
                      width={120}
                      height={120}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                <div className="px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#0E4B75]">
                  <span>Explore Compatible Models</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            );
          })()}

          <div className="grid grid-cols-1 gap-3">
            {APPLICATIONS.slice(1).map((app) => {
              const Icon = app.icon;
              return (
                <Link
                  key={`mob-${app.title}`}
                  href={app.href}
                  className="app-card-reveal bg-white border border-slate-200/95 rounded-xl p-3.5 flex items-center gap-3.5 shadow-2xs"
                >
                  <div className="w-20 h-20 rounded-lg bg-[#FAF9F6] border border-slate-200/80 p-2 flex items-center justify-center shrink-0">
                    <img
                      src={app.image}
                      alt={app.title}
                      className="max-h-full w-auto object-contain select-none"
                      width={72}
                      height={72}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <Icon size={12} className="text-[#0E4B75] shrink-0" />
                      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-slate-500 truncate">
                        {app.tag}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0A1E36] mt-0.5 leading-snug">
                      {app.title}
                    </h3>
                    <p className="text-[11.5px] text-slate-600 line-clamp-2 mt-0.5 leading-snug">
                      {app.desc}
                    </p>
                  </div>

                  <ArrowRight size={15} className="text-[#0E4B75] shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet 4 Image-Led Application Cards (>= 768px) */}
        <div className="hidden md:grid md:grid-cols-2 gap-5 lg:gap-6">
          {APPLICATIONS.map((app) => {
            const Icon = app.icon;
            return (
              <Link
                key={app.title}
                href={app.href}
                className="app-card-reveal group bg-white border border-slate-200/90 hover:border-[#0E4B75]/45 rounded-xl overflow-hidden flex flex-col sm:flex-row shadow-2xs hover:shadow-md transition-all duration-200"
              >
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow order-2 sm:order-1">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-[#EAF2F8] text-[#0E4B75] flex items-center justify-center shrink-0">
                        <Icon size={15} />
                      </div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                        {app.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0A1E36] group-hover:text-[#0E4B75] transition-colors">
                      {app.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {app.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E4B75]">
                    <span>Explore Compatible Models</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                <div className="sm:w-40 lg:w-44 bg-[#FAF9F6] border-b sm:border-b-0 sm:border-l border-slate-200/80 p-4 flex items-center justify-center shrink-0 order-1 sm:order-2">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="h-28 sm:h-32 w-auto object-contain group-hover:scale-[1.04] transition-transform duration-300 select-none"
                    width={140}
                    height={140}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
