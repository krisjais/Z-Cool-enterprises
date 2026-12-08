import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ExternalLink, ArrowRight, UserCheck, Building2 } from 'lucide-react';
import { COMPANY_DETAILS } from '@/constants/company';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-10 md:py-18 lg:py-20 bg-[#F8F8F6] border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200/90 rounded-xl p-6 sm:p-8 lg:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

            {/* Left Column: Concise Company Intro (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0E4B75] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0E4B75]" />
                <span>About Z Cool Enterprises · Mumbai Technical Desk</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1E36] tracking-tight">
                Direct B2B Compressor Sourcing Since {COMPANY_DETAILS.profile.establishedYear}
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {COMPANY_DETAILS.profile.historicalNarrative}
              </p>

              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <span className="px-3 py-1.5 rounded-md bg-[#F8F8F6] border border-slate-200 text-slate-700 font-medium">
                  {COMPANY_DETAILS.profile.natureOfBusiness}
                </span>
                <span className="px-3 py-1.5 rounded-md bg-[#F8F8F6] border border-slate-200 text-slate-700 font-medium">
                  Pan-India Road Freight
                </span>
                <span className="px-3 py-1.5 rounded-md bg-[#F8F8F6] border border-slate-200 text-slate-700 font-medium">
                  GST Registered Proprietorship
                </span>
              </div>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-slate-300 hover:border-[#0E4B75] bg-white hover:bg-slate-50 text-[#0A1E36] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Building2 size={15} className="text-[#0E4B75]" />
                  <span>View Company Profile &amp; Statutory Details</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right Column: Mumbai Location & Direct Contact Card (5 cols) */}
            <div className="lg:col-span-5 bg-[#F8F8F6] border border-slate-200/90 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A1E36]">
                  Mumbai Operations Desk
                </span>
                <span className="font-mono text-[10px] text-[#0E4B75] bg-[#EAF2F8] px-2 py-0.5 rounded font-semibold">
                  Dharavi, Mumbai
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <UserCheck size={16} className="text-[#0E4B75] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[11px]">Proprietor / Technical Desk</span>
                    <strong className="text-[#0A1E36] font-semibold">
                      {COMPANY_DETAILS.owner} ({COMPANY_DETAILS.role})
                    </strong>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-[#0E4B75] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[11px]">Premises Address</span>
                    <span className="text-slate-700 leading-relaxed block">
                      {COMPANY_DETAILS.address.full}
                    </span>
                    <a
                      href={COMPANY_DETAILS.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0E4B75] hover:underline font-semibold text-xs mt-1"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={COMPANY_DETAILS.primaryTel}
                    className="flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-slate-200 hover:border-[#0E4B75] text-xs font-mono font-semibold text-[#0A1E36] transition-colors"
                  >
                    <Phone size={13} className="text-[#0E4B75] shrink-0" />
                    <span>{COMPANY_DETAILS.formattedPrimaryPhone}</span>
                  </a>
                  <a
                    href={COMPANY_DETAILS.mailto}
                    className="flex items-center gap-2 px-3 py-2 rounded-md bg-white border border-slate-200 hover:border-[#0E4B75] text-xs font-medium text-[#0A1E36] transition-colors min-w-0"
                  >
                    <Mail size={13} className="text-[#0E4B75] shrink-0" />
                    <span className="truncate">Email Desk</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
