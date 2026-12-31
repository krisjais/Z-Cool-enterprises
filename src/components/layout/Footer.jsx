import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageSquare, ExternalLink, ArrowUpRight } from 'lucide-react';
import { COMPANY_DETAILS } from '@/constants/company';

export default function Footer() {
  return (
    <footer className="bg-[#0A1E36] text-slate-300 border-t border-[#1E3A5F] pt-10 sm:pt-14 pb-8 sm:pb-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-[#1E3A5F]">

          {/* Brand Summary Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-white shadow-xs flex items-center justify-center p-1.5 shrink-0">
                <img
                  src="/logo-icon.png"
                  alt="Z Cool Enterprises Logo"
                  className="w-full h-full object-contain"
                  width={40}
                  height={40}
                  loading="lazy"
                />
              </div>
              <div>
                <span className="font-bold text-white text-base tracking-tight block">
                  Z COOL ENTERPRISES
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 font-medium block">
                  INDUSTRIAL HVAC COMPRESSORS
                </span>
              </div>
            </div>

            <p className="text-slate-300/90 text-sm leading-relaxed max-w-sm">
              B2B supplier of refurbished and replacement scroll, rotary, reciprocating, and VRF compressors for commercial air conditioning, chillers, and refrigeration across India.
            </p>

            <div className="pt-1 flex flex-wrap gap-2 text-[11px] font-mono text-slate-300">
              <span className="px-2.5 py-1 rounded bg-[#112A4A] border border-[#1E3A5F]">
                Mumbai Technical Desk
              </span>
              <span className="px-2.5 py-1 rounded bg-[#112A4A] border border-[#1E3A5F]">
                Multi-Brand Sourcing
              </span>
            </div>
          </div>

          {/* Useful Page Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-1.5 sm:space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/products" className="inline-block py-1 sm:py-0 hover:text-white transition-colors">
                  Compressor Catalogue
                </Link>
              </li>
              <li>
                <Link href="/#nameplate-matching" className="inline-block py-1 sm:py-0 hover:text-white transition-colors">
                  Model Matching
                </Link>
              </li>
              <li>
                <Link href="/applications" className="inline-block py-1 sm:py-0 hover:text-white transition-colors">
                  Applications
                </Link>
              </li>
              <li>
                <Link href="/brands" className="inline-block py-1 sm:py-0 hover:text-white transition-colors">
                  Sourced Brands
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-block py-1 sm:py-0 hover:text-white transition-colors">
                  About Z Cool
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block py-1 sm:py-0 hover:text-white transition-colors">
                  Contact Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Compressor Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Compressor Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/products?category=Scroll%20Compressors" className="hover:text-white transition-colors">
                  Scroll Compressors
                </Link>
              </li>
              <li>
                <Link href="/products?category=Rotary%20Compressors" className="hover:text-white transition-colors">
                  Rotary Compressors
                </Link>
              </li>
              <li>
                <Link href="/products?category=Reciprocating%20Compressors" className="hover:text-white transition-colors">
                  Reciprocating Compressors
                </Link>
              </li>
              <li>
                <Link href="/products?category=VRF%20%2F%20DC%20Inverter" className="hover:text-white transition-colors">
                  VRF / Inverter Compressors
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Mumbai Technical Desk
            </h3>
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="text-xs text-slate-300">
                Contact: <strong className="text-white font-semibold">{COMPANY_DETAILS.owner}</strong> ({COMPANY_DETAILS.role})
              </div>

              <a
                href={COMPANY_DETAILS.primaryTel}
                className="flex items-center gap-2 hover:text-white transition-colors font-mono text-xs"
              >
                <Phone size={14} className="text-sky-400 shrink-0" />
                <span>{COMPANY_DETAILS.formattedPrimaryPhone}</span>
              </a>

              <a
                href={COMPANY_DETAILS.secondaryTel}
                className="flex items-center gap-2 hover:text-white transition-colors font-mono text-xs text-slate-400"
              >
                <Phone size={14} className="text-slate-500 shrink-0" />
                <span>Alt: {COMPANY_DETAILS.formattedSecondaryPhone}</span>
              </a>

              <a
                href={COMPANY_DETAILS.mailto}
                className="flex items-center gap-2 hover:text-white transition-colors break-all text-xs"
              >
                <Mail size={14} className="text-sky-400 shrink-0" />
                <span>{COMPANY_DETAILS.email}</span>
              </a>

              <a
                href={COMPANY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors text-xs font-semibold pt-0.5"
              >
                <MessageSquare size={14} className="shrink-0" />
                <span>WhatsApp Technical Desk</span>
                <ArrowUpRight size={13} />
              </a>

              <div className="pt-2 border-t border-[#1E3A5F] space-y-1.5 text-xs text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="text-sky-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {COMPANY_DETAILS.address.full}
                  </span>
                </div>
                <a
                  href={COMPANY_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 text-xs font-semibold pl-5 pt-0.5 transition-colors"
                >
                  <span>Directions on Google Maps</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Nominative Trademark Disclaimer */}
        <div className="pt-6 pb-4 text-[11px] text-slate-400 leading-relaxed">
          <p>
            <strong className="text-slate-300 font-semibold">Nominative Trademark Notice:</strong> All brand names, model codes, and trademarks (including Copeland, Emerson, Daikin, Danfoss, LG, Mitsubishi, Highly, GMCC, Carrier, Hitachi, Panasonic, and Sanyo) displayed on this website are the property of their respective Original Equipment Manufacturers. Their display is strictly for product identification and replacement compatibility matching. Z.Cool Enterprises is an independent sourcing trader and not an authorized factory distributor.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Legal Pages */}
        <div className="pt-4 border-t border-[#1E3A5F] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Z Cool Enterprises. All rights reserved. Mumbai, Maharashtra, India.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 font-medium">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">&bull;</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true">&bull;</span>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Notice
            </Link>
            <span aria-hidden="true">&bull;</span>
            <Link href="/refund" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
