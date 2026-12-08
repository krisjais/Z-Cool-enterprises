'use client';

import React, { useEffect, useRef } from 'react';
import { Camera, Cpu, ClipboardCheck } from 'lucide-react';
import { gsap } from '@/lib/gsap';

const PROCESS_STEPS = [
  {
    num: '01',
    icon: Camera,
    title: 'Share the Nameplate',
    desc: 'Send a clear photograph of the compressor metal tag or label showing the model code, voltage, and refrigerant — via our upload form or WhatsApp.',
  },
  {
    num: '02',
    icon: Cpu,
    title: 'Check Model & Technical Compatibility',
    desc: 'Our Mumbai technical desk verifies displacement, electrical phase, refrigerant oil compatibility, and mounting footprint against OEM specifications.',
  },
  {
    num: '03',
    icon: ClipboardCheck,
    title: 'Confirm Availability & Quotation',
    desc: 'Receive confirmation on unit availability, condition status, freight dispatch options, and a formal commercial quotation.',
  },
];

export default function MatchingProcessSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Animate desktop connecting line progressively without hiding step cards
      gsap.fromTo(
        '.process-progress-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.out',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-18 lg:py-22 bg-white border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0E4B75] mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0E4B75]" />
            <span>How Model Matching Works</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1E36] tracking-tight">
            Three-Step Technical Verification
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            A structured workflow designed to prevent mismatched voltage, wrong refrigerant oil, or incompatible mounting dimensions on site.
          </p>
        </div>

        {/* Mobile V2: Vertical Technical Timeline (< 768px) */}
        <div className="md:hidden relative pl-4">
          {/* Continuous Vertical Connection Line */}
          <div
            className="absolute left-[31px] top-6 bottom-6 w-[2px] bg-slate-200 pointer-events-none"
            aria-hidden="true"
          >
            <div className="w-full h-full bg-gradient-to-b from-[#0E4B75] via-[#0E4B75] to-sky-300/60" />
          </div>

          <div className="space-y-5 relative z-10">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={`mob-${step.num}`}
                  className="process-step-card flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0A1E36] text-white flex items-center justify-center shadow-sm ring-4 ring-white shrink-0 mt-0.5">
                    <Icon size={17} className="text-sky-300" />
                  </div>

                  <div className="flex-1 bg-[#F8F8F6] border border-slate-200/90 rounded-xl p-4">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] font-bold text-[#0E4B75] uppercase tracking-widest">
                        Step {step.num}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        Verified
                      </span>
                    </div>
                    <h3 className="text-[15px] font-bold text-[#0A1E36] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed mt-1">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet Connecting Line + 3-Step Sequence (>= 768px) */}
        <div className="hidden md:block relative">
          {/* Desktop horizontal connecting track */}
          <div
            className="hidden md:block absolute top-7 left-[16%] right-[16%] h-[2px] bg-slate-200 pointer-events-none"
            aria-hidden="true"
          >
            <div className="process-progress-line h-full w-full bg-[#0E4B75]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative z-10">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="process-step-card flex md:flex-col items-start gap-4 md:gap-0 bg-[#F8F8F6] md:bg-transparent p-5 md:p-0 rounded-xl md:rounded-none border border-slate-200/80 md:border-0"
                >
                  {/* Step Node */}
                  <div className="flex items-center gap-3 md:mb-5 shrink-0">
                    <div className="w-14 h-14 rounded-lg bg-[#0A1E36] text-white flex items-center justify-center shadow-sm border-4 border-white">
                      <Icon size={22} className="text-sky-300" />
                    </div>
                    <span className="hidden md:inline-block font-mono text-xs font-bold text-[#0E4B75] bg-[#EAF2F8] px-2.5 py-1 rounded">
                      STEP {step.num}
                    </span>
                  </div>

                  {/* Step Content */}
                  <div className="md:bg-[#F8F8F6] md:border md:border-slate-200/90 md:rounded-xl md:p-6 md:w-full md:h-full">
                    <span className="md:hidden font-mono text-[10px] font-bold text-[#0E4B75] uppercase tracking-wider block mb-1">
                      Step {step.num}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0A1E36] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
