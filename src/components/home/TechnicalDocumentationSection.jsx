import React from 'react';
import Link from 'next/link';
import { FileText, Download, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS_CATALOG } from '@/data/products';
import { HIGHLY_FAMILY_CATALOGUE, getVerifiedDocumentInfo } from '@/lib/datasheetVerification';

export default function TechnicalDocumentationSection() {
  const danfossCandidate = PRODUCTS_CATALOG.find((p) => p.id === 'danfoss-sm110s4ea');
  const danfossDoc = danfossCandidate ? getVerifiedDocumentInfo(danfossCandidate) : null;
  const danfossModel = danfossDoc?.hasExactDatasheet ? danfossCandidate : null;

  return (
    <section className="py-10 md:py-16 lg:py-20 bg-white border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Explanation (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0E4B75] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E4B75]" />
              <span>Technical Documentation</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1E36] tracking-tight">
              Verified Model Specifications &amp; Technical Sheets
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every listed compressor model carries electrical ratings, displacement values, and refrigerant compatibility on its product page. Archived manufacturer PDFs are linked below where available, and additional OEM sheets are supplied on request.
            </p>

            <div className="space-y-2 pt-1 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#15803D] shrink-0" />
                <span>Displacement &amp; cooling capacity tables</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#15803D] shrink-0" />
                <span>Input voltage, phase &amp; frequency ratings</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#15803D] shrink-0" />
                <span>Exact-model &amp; series PDF documentation</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4B75] hover:text-[#093757] transition-colors"
              >
                <span>Browse All Model Specifications</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right Column: Verified Archived PDFs (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500 pb-1">
              Archived Manufacturer Documentation
            </div>

            {danfossModel && (
              <div className="bg-[#F8F8F6] border border-slate-200/90 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-md bg-white border border-slate-200 text-[#0E4B75] flex items-center justify-center shrink-0">
                    <FileText size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#0A1E36]">
                        {danfossModel.brand} {danfossModel.modelNumber || danfossModel.code}
                      </span>
                      <span className="font-mono text-[10px] text-[#15803D] bg-[#F0FDF4] border border-emerald-200 px-1.5 py-0.5 rounded">
                        Exact-Model PDF
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 truncate">
                      {danfossModel.datasheet.filename} · {danfossModel.voltage}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/products/${danfossModel.id}`}
                    className="min-h-[38px] px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0A1E36] flex items-center justify-center transition-colors"
                  >
                    Specs
                  </Link>
                  <a
                    href={danfossModel.datasheet.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] px-3.5 py-1.5 rounded-md bg-[#0E4B75] hover:bg-[#093757] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download size={13} />
                    <span>Datasheet</span>
                  </a>
                </div>
              </div>
            )}

            <div className="bg-[#F8F8F6] border border-slate-200/90 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-md bg-white border border-slate-200 text-[#0E4B75] flex items-center justify-center shrink-0">
                  <FileText size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0A1E36]">
                      {HIGHLY_FAMILY_CATALOGUE.title.replace(' Catalogue', '')}
                    </span>
                    <span className="font-mono text-[10px] text-[#0E4B75] bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded">
                      {HIGHLY_FAMILY_CATALOGUE.shortBadgeLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 truncate">
                    {HIGHLY_FAMILY_CATALOGUE.filename} · Multi-model reference
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/products?brand=Highly"
                  className="min-h-[38px] px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0A1E36] flex items-center justify-center transition-colors"
                >
                  Models
                </Link>
                <a
                  href={HIGHLY_FAMILY_CATALOGUE.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3.5 py-1.5 rounded-md bg-[#0E4B75] hover:bg-[#093757] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download size={13} />
                  <span>Catalogue</span>
                </a>
              </div>
            </div>

            <div className="bg-[#F8F8F6] border border-slate-200/90 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-md bg-white border border-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                  <FileText size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0A1E36]">
                      Copeland, Daikin, Bitzer, Mitsubishi &amp; More
                    </span>
                    <span className="font-mono text-[10px] text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                      OEM Sheet on Request
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Request exact-model OEM wiring diagrams &amp; performance curves from our Mumbai desk.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/products"
                  className="min-h-[38px] px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0A1E36] flex items-center justify-center transition-colors"
                >
                  Catalogue
                </Link>
                <a
                  href="#home-quote"
                  className="min-h-[38px] px-3.5 py-1.5 rounded-md bg-[#0A1E36] hover:bg-[#0E4B75] text-white text-xs font-semibold flex items-center justify-center transition-colors"
                >
                  Request Sheet
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
