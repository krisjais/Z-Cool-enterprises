'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Phone, Mail, MessageSquare, CheckCircle2,
  AlertCircle, Loader2, Send, RotateCcw, ArrowUpRight, Camera
} from 'lucide-react';
import PhotoUpload from '@/components/ui/PhotoUpload';
import { submitInquiry } from '@/lib/api';
import { COMPANY_DETAILS } from '@/constants/company';
import { gsap } from '@/lib/gsap';

export default function HomeQuoteSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    model: '',
    requirement: '',
    consentGiven: false,
  });

  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [inquiryRef, setInquiryRef] = useState(null);
  const [submitError, setSubmitError] = useState(null);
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
        '.cta-reveal',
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

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required.';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (formData.phone.trim().length < 8) {
      errs.phone = 'Please provide a valid contact phone number.';
    }
    if (!formData.consentGiven) {
      errs.consent = 'Please acknowledge the Privacy Policy before submitting.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim() || undefined,
        model: formData.model.trim() || undefined,
        message: formData.requirement.trim() || 'Fast quote request from homepage',
        type: 'quote',
        source: 'homepage_quote_section',
        consentGiven: true,
      };

      const result = await submitInquiry(payload, photo);
      const ref = result.inquiryId || result.data?.inquiryId || 'CONFIRMED';
      setInquiryRef(ref);
      setSubmitSuccess(true);

      const waMsg = [
        `*NEW COMPRESSOR INQUIRY [Ref: #${ref}]*`,
        `----------------------------------------`,
        `*Buyer:* ${formData.name.trim()}`,
        `*Phone:* ${formData.phone.trim()}`,
        formData.company.trim() ? `*Company:* ${formData.company.trim()}` : null,
        `*Model / Spec:* ${formData.model.trim() || 'Open match'}`,
        formData.requirement.trim() ? `*Notes:* ${formData.requirement.trim()}` : null,
        photo ? `*Photo:* Nameplate photo attached` : null,
        `----------------------------------------`,
        `Sent via Z.Cool Enterprises Portal (+91 99209 06508)`,
      ]
        .filter(Boolean)
        .join('\n');

      const waLink = `https://wa.me/919920906508?text=${encodeURIComponent(waMsg)}`;
      if (typeof window !== 'undefined') {
        window.open(waLink, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      setSubmitError(err.message || 'Failed to submit quote request. Please try again or reach us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      company: '',
      model: '',
      requirement: '',
      consentGiven: false,
    });
    setPhoto(null);
    setErrors({});
    setSubmitSuccess(false);
    setInquiryRef(null);
    setSubmitError(null);
  };

  return (
    <section
      id="quote-section"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 bg-[#0A1E36] text-white overflow-hidden"
    >
      {/* Subtle Architectural Blueprint Grid on Navy */}
      <div className="absolute inset-0 pointer-events-none architectural-grid-dark opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Left Column: High-Contrast Direct Actions (5 cols) */}
          <div className="cta-reveal lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-300 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span>Direct Procurement Desk</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Request a Compressor Quote or Send a Nameplate Photo
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Connect with our Mumbai technical desk for model verification, replacement compatibility, and pan-India road freight dispatch.
              </p>
            </div>

            {/* Direct Action Cards */}
            <div className="space-y-3 pt-1">
              <a
                href={COMPANY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3.5 p-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white transition-colors shadow-sm group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-100 block">
                      WhatsApp Technical Desk
                    </span>
                    <strong className="text-sm sm:text-base font-semibold">
                      {COMPANY_DETAILS.formattedPrimaryPhone}
                    </strong>
                  </div>
                </div>
                <ArrowUpRight size={18} className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={COMPANY_DETAILS.primaryTel}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-[#112A4A] hover:bg-[#16365E] border border-[#1E3A5F] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 text-sky-300 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Primary Calling Line
                    </span>
                    <strong className="text-white font-mono text-sm font-semibold">
                      {COMPANY_DETAILS.formattedPrimaryPhone}
                    </strong>
                  </div>
                </a>

                <a
                  href={COMPANY_DETAILS.mailto}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-[#112A4A] hover:bg-[#16365E] border border-[#1E3A5F] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 text-sky-300 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Formal POs &amp; RFQs
                    </span>
                    <strong className="text-white text-xs sm:text-sm font-semibold break-all">
                      {COMPANY_DETAILS.email}
                    </strong>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Live Quote & Nameplate Upload Form (7 cols) */}
          <div className="cta-reveal lg:col-span-7 bg-white text-[#0F172A] rounded-xl p-5 sm:p-8 lg:p-9 shadow-xl border border-slate-200">
            {submitSuccess ? (
              <div className="space-y-5 py-4">
                <div className="border-b border-slate-200 pb-4">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#15803D] bg-[#F0FDF4] border border-emerald-200 px-3 py-1 rounded mb-2">
                    <CheckCircle2 size={14} />
                    <span>ENQUIRY REGISTERED</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A1E36]">
                    Quote Request Received
                  </h3>
                  <p className="text-slate-600 text-sm mt-1">
                    Your specifications have been saved. Our Mumbai technical team will review compressor availability.
                  </p>
                </div>

                <div className="bg-[#F8F8F6] border border-slate-200 rounded-lg p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
                    <span className="font-mono text-slate-500 font-semibold">REFERENCE ID:</span>
                    <span className="font-mono font-bold text-[#0E4B75] bg-white px-2.5 py-1 rounded border border-slate-300">
                      {inquiryRef}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <span className="text-slate-500 block">Buyer:</span>
                      <strong className="text-[#0A1E36]">{formData.name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Phone:</span>
                      <strong className="text-[#0A1E36]">{formData.phone}</strong>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-500 block">Model Match:</span>
                      <strong className="text-[#0E4B75]">{formData.model || 'To be verified from nameplate'}</strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={`${COMPANY_DETAILS.whatsappUrl}?text=${encodeURIComponent(
                      `*COMPRESSOR INQUIRY [Ref: ${inquiryRef}]*\nBuyer: ${formData.name}\nPhone: ${formData.phone}\nModel: ${formData.model || 'Open match'}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-6 py-2.5 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <MessageSquare size={16} />
                    <span>Follow Up on WhatsApp (Ref #{inquiryRef})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full min-h-[42px] px-4 py-2 rounded-md border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw size={14} />
                    <span>Submit Another Inquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="border-b border-slate-200 pb-3 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0A1E36]">
                      Request a Compressor Quote
                    </h3>
                    <p className="text-slate-500 text-xs mt-0.5">
                      Enter your model code or attach a nameplate photo below.
                    </p>
                  </div>
                  <Camera size={20} className="text-[#0E4B75] shrink-0 hidden sm:block" />
                </div>

                {submitError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-md text-xs flex items-start gap-2">
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    <div>
                      <strong>Submission Failed:</strong> {submitError}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="home-quote-name"
                      className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Your Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="home-quote-name"
                      type="text"
                      required
                      placeholder="e.g. Ramesh Patel"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: null });
                      }}
                      className={`w-full min-h-[44px] px-3.5 py-2 bg-[#F8F8F6] border rounded-md text-sm text-[#0A1E36] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0E4B75]/15 transition-all ${
                        errors.name
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-slate-300 focus:border-[#0E4B75]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-rose-600 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={12} />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="home-quote-phone"
                      className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Phone / WhatsApp <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="home-quote-phone"
                      type="tel"
                      required
                      placeholder="+91 99209 06508"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: null });
                      }}
                      className={`w-full min-h-[44px] px-3.5 py-2 bg-[#F8F8F6] border rounded-md text-sm text-[#0A1E36] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0E4B75]/15 transition-all ${
                        errors.phone
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-slate-300 focus:border-[#0E4B75]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-rose-600 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle size={12} />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="home-quote-company"
                      className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Company / Firm
                    </label>
                    <input
                      id="home-quote-company"
                      type="text"
                      placeholder="e.g. Apex Chillers Mumbai"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#F8F8F6] border border-slate-300 rounded-md text-sm text-[#0A1E36] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="home-quote-model"
                      className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Model / Part Code
                    </label>
                    <input
                      id="home-quote-model"
                      type="text"
                      placeholder="e.g. ZR72KC-TFD / JT160"
                      value={formData.model}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#F8F8F6] border border-slate-300 rounded-md text-sm text-[#0A1E36] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15 transition-all"
                    />
                  </div>
                </div>

                <PhotoUpload
                  label="Send a Nameplate Photo (Optional)"
                  onPhotoSelect={(file) => setPhoto(file)}
                />

                <div>
                  <label
                    htmlFor="home-quote-requirement"
                    className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1"
                  >
                    Requirement Notes / Voltage / Refrigerant
                  </label>
                  <textarea
                    id="home-quote-requirement"
                    rows={2}
                    placeholder="e.g. Need 415V 3-phase replacement for water chiller..."
                    value={formData.requirement}
                    onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#F8F8F6] border border-slate-300 rounded-md text-sm text-[#0A1E36] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15 transition-all resize-y"
                  />
                </div>

                <div className="pt-0.5">
                  <div className="flex items-start gap-2.5">
                    <input
                      id="home-quote-consent"
                      type="checkbox"
                      checked={formData.consentGiven}
                      onChange={(e) => {
                        setFormData({ ...formData, consentGiven: e.target.checked });
                        if (errors.consent) setErrors({ ...errors, consent: null });
                      }}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/30 cursor-pointer"
                    />
                    <label
                      htmlFor="home-quote-consent"
                      className="text-xs text-slate-600 leading-snug cursor-pointer select-none"
                    >
                      I have read the{' '}
                      <Link
                        href="/privacy"
                        target="_blank"
                        className="text-[#0E4B75] font-semibold underline underline-offset-2 hover:text-[#093757]"
                      >
                        Privacy Policy
                      </Link>{' '}
                      and understand that my information will be used to respond to this enquiry.
                    </label>
                  </div>
                  {errors.consent && (
                    <p className="text-rose-600 font-mono text-[11px] mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} />
                      <span>{errors.consent}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[48px] py-3 px-6 bg-[#0E4B75] hover:bg-[#093757] text-white text-sm font-semibold flex items-center justify-center gap-2 rounded-md shadow-xs cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        <span>Submitting Quote Request...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Submit Quote Request</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
