'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Send, ShieldCheck, CheckCircle2, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import PhotoUpload from './PhotoUpload';
import { submitInquiry } from '@/lib/api';

export default function QuoteModal({
  isOpen,
  onClose,
  initialProduct = null,
  defaultModel = '',
}) {
  const resolvedBrand = initialProduct?.brand || '';
  const resolvedModel = initialProduct?.code || initialProduct?.name || defaultModel || '';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    brand: resolvedBrand,
    model: resolvedModel,
    quantity: '1 Unit',
    requirement: '',
    consentGiven: false,
  });

  const [photo, setPhoto] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [inquiryRef, setInquiryRef] = useState(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  // Sync formData with initialProduct or defaultModel when modal opens
  useEffect(() => {
    if (isOpen && (initialProduct || defaultModel)) {
      setFormData((prev) => ({
        ...prev,
        brand: initialProduct?.brand || prev.brand,
        model: initialProduct?.code || initialProduct?.name || defaultModel || prev.model,
      }));
    }
  }, [isOpen, initialProduct, defaultModel]);

  // Lock page scroll while modal is open & handle Escape key
  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error('Please fill in your Name and Contact Phone number.');
      return;
    }

    if (formData.phone.trim().length < 7) {
      toast.error('Please enter a valid phone number with at least 7 digits.');
      return;
    }

    if (!formData.consentGiven) {
      toast.error('Please acknowledge the Privacy Policy before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitInquiry(
        {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          brand: formData.brand.trim(),
          model: formData.model.trim(),
          quantity: formData.quantity,
          requirement: formData.requirement.trim(),
          type: 'quote',
          source: 'quote_modal',
          consentGiven: true,
        },
        photo
      );

      if (res && res.success) {
        const refId = res.inquiryId || res.data?.id || 'CONFIRMED';
        setInquiryRef(refId);
        setSubmitted(true);
        toast.success('Quote request registered successfully!');

        const waLines = [
          `*NEW COMPRESSOR QUOTE INQUIRY*`,
          `*Ref ID:* #${refId}`,
          `----------------------------------------`,
          `*Buyer Name:* ${formData.name.trim()}`,
          `*Phone:* ${formData.phone.trim()}`,
          formData.company.trim() ? `*Company:* ${formData.company.trim()}` : null,
          formData.email.trim() ? `*Email:* ${formData.email.trim()}` : null,
          ``,
          `*Compressor Requirement:*`,
          formData.brand.trim() ? `• Brand: ${formData.brand.trim()}` : null,
          formData.model.trim() ? `• Model / Code: ${formData.model.trim()}` : null,
          `• Quantity: ${formData.quantity}`,
          formData.requirement.trim() ? `• Notes: ${formData.requirement.trim()}` : null,
          photo ? `• Photo: Nameplate photo attached` : null,
          `----------------------------------------`,
          `Sent via Z.Cool Enterprises Portal (+91 99209 06508)`,
        ].filter((line) => line !== null);

        const directWaUrl = `https://wa.me/919920906508?text=${encodeURIComponent(waLines.join('\n'))}`;
        setWhatsappUrl(directWaUrl);

        if (typeof window !== 'undefined') {
          window.open(directWaUrl, '_blank', 'noopener,noreferrer');
        }
      } else {
        throw new Error(res?.message || 'Submission failed');
      }
    } catch (err) {
      toast.error(err.message || 'Unable to submit quote request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-end sm:items-center justify-center sm:p-4 bg-[#0A1E36]/75 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="relative w-full max-w-xl bg-white rounded-t-xl sm:rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh]">

        {/* Modal Header */}
        <div className="bg-[#0A1E36] text-white px-4 sm:px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded bg-[#0E4B75] flex items-center justify-center font-mono font-bold text-xs text-white shrink-0 border border-white/15">
              Z
            </div>
            <div className="min-w-0">
              <h3 id="quote-modal-title" className="font-bold text-sm sm:text-base text-white tracking-tight truncate">
                Request Compressor Quote
              </h3>
              <p className="font-mono text-[10px] text-sky-300 uppercase tracking-widest truncate">
                Mumbai Technical Procurement Desk
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1.5 transition-colors rounded-md hover:bg-white/10 cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center shrink-0"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-grow pb-safe">
          {submitted ? (
            <div className="py-6 flex flex-col items-center justify-center text-center space-y-3.5">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 size={30} />
              </div>
              <h4 className="font-bold text-xl text-[#0A1E36]">Quote Request Registered</h4>
              <p className="text-slate-600 text-xs sm:text-sm max-w-md leading-relaxed">
                Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your inquiry has been registered in our Mumbai technical dispatch system.
              </p>
              {inquiryRef && (
                <div className="bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-md font-mono text-xs text-slate-700">
                  <span className="text-slate-500 mr-2">REFERENCE ID:</span>
                  <span className="font-bold text-[#0E4B75] tracking-wider">{String(inquiryRef)}</span>
                </div>
              )}
              <p className="text-slate-500 text-xs">
                Our sourcing engineers will review availability and contact you at <strong className="text-slate-800">{formData.phone}</strong>.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold uppercase tracking-wider rounded-md flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
                  >
                    <MessageSquare size={16} />
                    <span>Send via WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setInquiryRef(null);
                    setPhoto(null);
                    setWhatsappUrl('');
                    onClose();
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-[#0A1E36] hover:bg-[#112A4A] text-white text-xs font-semibold uppercase tracking-wider rounded-md cursor-pointer transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="modal-name" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                  />
                </div>

                <div>
                  <label htmlFor="modal-phone" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="modal-company" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Company Name
                  </label>
                  <input
                    id="modal-company"
                    type="text"
                    name="company"
                    placeholder="e.g. Apex HVAC Services"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                  />
                </div>

                <div>
                  <label htmlFor="modal-email" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label htmlFor="modal-brand" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Brand
                  </label>
                  <input
                    id="modal-brand"
                    type="text"
                    name="brand"
                    placeholder="Copeland / Daikin"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                  />
                </div>

                <div>
                  <label htmlFor="modal-model" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Model / Part No.
                  </label>
                  <input
                    id="modal-model"
                    type="text"
                    name="model"
                    placeholder="e.g. ZR72KC-TFD"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                  />
                </div>

                <div>
                  <label htmlFor="modal-qty" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Quantity
                  </label>
                  <select
                    id="modal-qty"
                    name="quantity"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                  >
                    <option value="1 Unit">1 Unit</option>
                    <option value="2-5 Units">2 - 5 Units</option>
                    <option value="6-10 Units">6 - 10 Units</option>
                    <option value="10+ Bulk Order">10+ Bulk Order</option>
                  </select>
                </div>
              </div>

              <PhotoUpload
                onPhotoSelect={(file) => setPhoto(file)}
                label="Compressor Nameplate Photo (Optional)"
              />

              <div>
                <label htmlFor="modal-notes" className="block font-mono text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Operating Notes / Voltage / Refrigerant
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  placeholder="Specify chiller brand, refrigerant (R22/R410A/R407C), or voltage..."
                  value={formData.requirement}
                  onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/15"
                />
              </div>

              <div className="pt-0.5">
                <div className="flex items-start gap-2.5">
                  <input
                    id="modal-quote-consent"
                    type="checkbox"
                    checked={formData.consentGiven}
                    onChange={(e) => setFormData({ ...formData, consentGiven: e.target.checked })}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0E4B75] focus:ring-2 focus:ring-[#0E4B75]/30 cursor-pointer"
                  />
                  <label
                    htmlFor="modal-quote-consent"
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
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 font-mono text-[11px] text-slate-500">
                  <ShieldCheck size={14} className="text-[#15803D]" />
                  <span>Direct Mumbai Technical Desk</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] px-6 py-2.5 bg-[#0E4B75] hover:bg-[#093757] text-white font-semibold text-xs uppercase tracking-wider rounded-md transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer disabled:opacity-50"
                >
                  <Send size={15} />
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
