'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Send, Cpu, FileText } from 'lucide-react';
import QuoteModal from './QuoteModal';
import { resolveImageUrl } from '@/lib/api';
import { getVerifiedDocumentInfo } from '@/lib/datasheetVerification';

export default function ProductCard({
  product,
  onQuoteClick,
  priority = false,
  className = '',
}) {
  const [internalQuoteOpen, setInternalQuoteOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [tiltStyle, setTiltStyle] = useState(undefined);

  if (!product) return null;

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      transform: `perspective(900px) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(px * 3).toFixed(2)}deg)`,
    });
  };

  const handlePointerLeave = () => setTiltStyle(undefined);

  const handleQuote = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuoteClick) {
      onQuoteClick(product);
    } else {
      setInternalQuoteOpen(true);
    }
  };

  const hasRealImage =
    !imgError &&
    Array.isArray(product.images) &&
    product.images.length > 0 &&
    product.imageType !== 'placeholder';

  const imageSrc = hasRealImage ? resolveImageUrl(product.images[0]) : null;

  // Determine if the src is an external Cloudinary / http URL (requires unoptimised or domain config)
  const isExternal = imageSrc && (imageSrc.startsWith('http://') || imageSrc.startsWith('https://'));

  const altText = `${product.brand ? `${product.brand} ` : ''}${product.name || product.code || 'Compressor'}`.trim();

  const docInfo = getVerifiedDocumentInfo(product);

  const specRows = product.keySpecs || [
    { label: 'Capacity',    value: product.coolingCapacity || product.displacement },
    { label: 'Electrical',  value: product.voltage },
    { label: 'Primary Use', value: product.application },
  ];

  return (
    <>
      <article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={tiltStyle}
        className={`group flex flex-col h-full bg-white border border-slate-200/90 rounded-xl hover:border-[#0E4B75]/45 hover:shadow-md transition-[border-color,box-shadow,transform] duration-200 ease-out text-[#0F172A] overflow-hidden will-change-transform ${className}`}
      >
        {/* ── 1. HEADER BAR: BRAND & STATUS BADGE ── */}
        <div className="px-3.5 sm:px-4 py-2.5 bg-[#FAF9F6] border-b border-slate-200/80 flex items-center justify-between gap-2 text-xs">
          <span className="font-mono font-bold text-[#0A1E36] tracking-tight text-xs shrink-0">
            {product.brand || 'INDUSTRIAL'}
          </span>

          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-2xs truncate max-w-[65%]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0E4B75] shrink-0" />
            <span className="truncate">{product.verificationStatus || 'Sourcing Reference'}</span>
          </span>
        </div>

        {/* ── 2A. PRODUCT IMAGE / TECHNICAL SILHOUETTE ── */}
        <div className="relative h-44 sm:h-48 bg-[#FBFBFA] flex flex-col items-center justify-center p-3 overflow-hidden">
          {hasRealImage && imageSrc ? (
            <Link
              href={`/products/${product.id}`}
              className="w-full h-full flex flex-col items-center justify-center relative"
              aria-label={`View details for ${product.name}`}
            >
              <div className="relative w-full h-[140px] flex items-center justify-center shrink-0">
                <Image
                  src={imageSrc}
                  alt={altText}
                  fill
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-200 select-none"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  priority={priority}
                  loading={priority ? undefined : 'lazy'}
                  decoding="async"
                  unoptimized={isExternal}
                  onError={() => setImgError(true)}
                />
              </div>
              <div className="w-28 sm:w-36 h-1.5 bg-slate-900/10 rounded-full blur-[2px] mt-1 pointer-events-none" />
            </Link>
          ) : (
            /* Honest Technical Silhouette */
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-3 bg-stone-50/90 rounded-lg border border-dashed border-stone-300">
              <div className="w-10 h-10 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center mb-1.5">
                <Cpu size={20} className="text-[#0E4B75]" />
              </div>
              <span className="text-xs font-bold text-slate-800">
                Technical Silhouette
              </span>
              <p className="text-[11px] text-slate-500 max-w-[210px] mt-0.5 leading-tight font-medium">
                Physical photograph awaiting workshop verification.
              </p>
            </div>
          )}
        </div>

        {/* ── 2B. DISCLAIMER CAPTION (compact single-line) ── */}
        <div className="px-3 py-1.5 bg-stone-50 border-t border-b border-stone-200 text-center">
          <p
            title={product.imageDisclaimer || 'Representative model — confirm by nameplate'}
            className="text-[10.5px] text-slate-600 leading-snug font-medium truncate"
          >
            {product.imageDisclaimer || 'Representative model — confirm by nameplate'}
          </p>
        </div>

        {/* ── 3. PRODUCT IDENTIFICATION & SPECS ── */}
        <div className="p-4 sm:p-5 flex flex-col flex-grow gap-3.5">
          <div className="space-y-1.5">
            {product.code && (
              <div className="text-xs font-bold font-mono text-[#0E4B75] tracking-wide">
                MODEL: {product.code}
              </div>
            )}

            <h3 className="font-bold text-slate-900 text-base leading-snug">
              <Link
                href={`/products/${product.id}`}
                className="hover:text-[#0E4B75] transition-colors line-clamp-2"
              >
                {product.name}
              </Link>
            </h3>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-2">
              {product.shortDescription || product.tagline || product.description}
            </p>
          </div>

          {/* ── 4. SPEC ROWS (pinned with actions so card buttons align cleanly) ── */}
          <div className="mt-auto space-y-3">
          {specRows.length > 0 && (
            <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs">
              {specRows.slice(0, 3).map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-2.5">
                  <span className="text-slate-500 shrink-0 text-[11px] font-medium">
                    {item.label}:
                  </span>
                  <span className="text-slate-900 font-semibold text-right text-[11px] leading-tight">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* ── 4B. VERIFIED DOCUMENT STATUS ── */}
          <div>
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-medium px-2 py-0.5 rounded border ${
                docInfo.type === 'exact-model'
                  ? 'text-[#15803D] bg-[#F0FDF4] border-emerald-200'
                  : docInfo.type === 'family-catalogue'
                  ? 'text-[#0E4B75] bg-sky-50 border-sky-200'
                  : 'text-slate-600 bg-slate-50 border-slate-200'
              }`}
            >
              <FileText size={11} className="shrink-0" />
              <span>{docInfo.shortBadgeLabel}</span>
            </span>
          </div>

          {/* ── 5. CARD ACTIONS ── */}
          <div className="pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-2">
            <Link
              href={`/products/${product.id}`}
              className="min-h-[42px] px-3 py-2 bg-white border border-slate-300 hover:border-[#0E4B75] hover:bg-slate-50 text-[#0A1E36] rounded-md text-xs font-semibold flex items-center justify-center gap-1 transition-colors text-center"
            >
              <span>View Details</span>
              <ChevronRight size={14} className="shrink-0 text-slate-500" />
            </Link>

            <button
              type="button"
              onClick={handleQuote}
              className="min-h-[42px] px-3 py-2 bg-[#0E4B75] hover:bg-[#093757] text-white rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-center shadow-2xs toggle-squash"
            >
              <Send size={13} className="shrink-0" />
              <span>Enquire</span>
            </button>
          </div>
          </div>
        </div>
      </article>

      {!onQuoteClick && (
        <QuoteModal
          isOpen={internalQuoteOpen}
          onClose={() => setInternalQuoteOpen(false)}
          initialProduct={product}
        />
      )}
    </>
  );
}
