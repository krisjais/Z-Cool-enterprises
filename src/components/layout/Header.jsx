'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, MessageSquare, Camera, ChevronRight, Phone, ArrowUpRight } from 'lucide-react';
import QuoteModal from '../ui/QuoteModal';
import { COMPANY_DETAILS } from '@/constants/company';
import { useMagnetic } from '@/hooks/useMagnetic';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const pathname = usePathname();
  const menuBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const magneticCtaRef = useMagnetic(0.2);

  // Subtle elevation on scroll
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll ONLY while mobile navigation drawer is open
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      // Move focus to close button inside drawer for keyboard/screen-reader accessibility
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [isOpen]);

  // Close mobile drawer on Escape key and restore focus to trigger button
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        requestAnimationFrame(() => menuBtnRef.current?.focus());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Compressors', path: '/products', prefetch: true },
    { name: 'Categories', path: '/#categories' },
    { name: 'Model Matching', path: '/#nameplate-matching' },
    { name: 'Applications', path: '/#applications' },
    { name: 'About', path: '/about', prefetch: true },
    { name: 'Contact', path: '/contact', prefetch: true },
  ];

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[995] transition-all duration-300 ${
          isScrolled
            ? 'h-14 sm:h-[60px] liquid-header-scrolled border-b border-slate-200/80'
            : 'h-16 bg-[#F8F8F6]/95 backdrop-blur-sm border-b border-slate-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-2 min-[360px]:gap-3">

          {/* Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-2.5 min-w-0 flex-1 lg:flex-initial group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4B75] rounded-md py-1"
            aria-label="Z Cool Enterprises Homepage"
          >
            <div className="w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 rounded-md bg-white border border-slate-200 shadow-2xs flex items-center justify-center p-1 shrink-0 group-hover:border-[#0E4B75]/40 transition-colors">
              <img
                src="/logo-icon.png"
                alt="Z Cool Enterprises Logo"
                className="w-full h-full object-contain"
                width={36}
                height={36}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-xs min-[360px]:text-sm tracking-tight text-[#0A1E36] leading-tight truncate">
                Z COOL ENTERPRISES
              </span>
              <span className="font-mono text-[9px] min-[360px]:text-[10px] uppercase tracking-widest text-slate-500 font-medium truncate">
                INDUSTRIAL HVAC SOURCING
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-[13px] font-medium transition-colors px-2.5 xl:px-3 py-2 rounded-md whitespace-nowrap ${
                    isActive
                      ? 'text-[#0E4B75] bg-[#EAF2F8] font-semibold'
                      : 'text-slate-600 hover:text-[#0A1E36] hover:bg-slate-100/70'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop & Tablet Actions */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a
              href={COMPANY_DETAILS.primaryTel}
              className="hidden xl:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-md text-xs font-mono font-medium text-slate-700 hover:text-[#0E4B75] hover:bg-white border border-slate-200/90 bg-white/70 transition-colors"
              title="Call Mumbai Technical Desk"
            >
              <Phone size={13} className="text-[#0E4B75]" />
              <span>{COMPANY_DETAILS.formattedPrimaryPhone}</span>
            </a>

            <button
              ref={magneticCtaRef}
              type="button"
              onClick={() => setIsQuoteModalOpen(true)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider bg-[#0E4B75] hover:bg-[#093757] text-white shadow-xs transition-colors cursor-pointer toggle-squash"
            >
              <Camera size={14} />
              <span>Request Quote</span>
            </button>
          </div>

          {/* Mobile Quick Actions & Drawer Toggle */}
          <div className="flex lg:hidden items-center gap-1.5 min-[360px]:gap-2 shrink-0">
            <a
              href={COMPANY_DETAILS.primaryTel}
              className="flex hide-below-360 sm:hidden min-h-[40px] min-w-[40px] p-2 rounded-md border border-slate-200 text-slate-700 bg-white items-center justify-center transition-colors active:scale-95"
              aria-label="Call Mumbai Desk directly"
              title={`Call Mumbai Desk (${COMPANY_DETAILS.formattedPrimaryPhone})`}
            >
              <Phone size={17} className="text-[#0E4B75]" />
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className="min-h-[40px] min-w-[40px] p-2 rounded-md border border-slate-200 text-[#0A1E36] bg-white hover:bg-slate-50 flex items-center justify-center transition-colors cursor-pointer toggle-squash"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* ── MOBILE ACCESSIBLE NAVIGATION DRAWER ── */}
      <div
        id="mobile-navigation"
        className={`lg:hidden fixed inset-0 z-[998] transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        aria-hidden={!isOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#0A1E36]/45 backdrop-blur-xs"
          onClick={() => {
            setIsOpen(false);
            requestAnimationFrame(() => menuBtnRef.current?.focus());
          }}
        />

        {/* Slide-over Drawer Panel (Origin-aware from menu trigger) */}
        <div
          className={`absolute top-0 right-0 h-[100dvh] w-full max-w-[360px] bg-[#F8F8F6] border-l border-slate-200 shadow-2xl flex flex-col justify-between origin-top-right transition-all duration-250 ease-out ${
            isOpen ? 'translate-x-0 scale-100 opacity-100' : 'translate-x-6 scale-95 opacity-0'
          }`}
        >
          {/* Drawer Top Bar */}
          <div className="px-5 h-16 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-md bg-white border border-slate-200 flex items-center justify-center p-1 shrink-0">
                <img
                  src="/logo-icon.png"
                  alt="Z Cool Enterprises"
                  className="w-full h-full object-contain"
                  width={32}
                  height={32}
                />
              </div>
              <div className="min-w-0">
                <span className="font-bold text-xs tracking-tight text-[#0A1E36] block truncate">
                  Z COOL ENTERPRISES
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 block truncate">
                  MUMBAI TECHNICAL DESK
                </span>
              </div>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setIsOpen(false);
                requestAnimationFrame(() => menuBtnRef.current?.focus());
              }}
              className="min-h-[40px] min-w-[40px] rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:text-[#0A1E36] flex items-center justify-center cursor-pointer"
              aria-label="Close Navigation Menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-2.5 px-1">
                Navigation &amp; Sourcing
              </div>
              <nav className="flex flex-col space-y-1.5" aria-label="Mobile Menu Links">
                <Link
                  href="/"
                  className={`min-h-[46px] flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm font-semibold border transition-colors ${
                    pathname === '/'
                      ? 'bg-[#EAF2F8] border-[#0E4B75]/30 text-[#0E4B75]'
                      : 'bg-white border-slate-200 text-[#0A1E36] hover:border-slate-300'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span>Home</span>
                  <ChevronRight size={16} className="text-slate-400" />
                </Link>
                {navLinks.map((link) => {
                  const isActive = pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      href={link.path}
                      className={`min-h-[46px] flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm font-semibold border transition-colors ${
                        isActive
                          ? 'bg-[#EAF2F8] border-[#0E4B75]/30 text-[#0E4B75]'
                          : 'bg-white border-slate-200 text-[#0A1E36] hover:border-slate-300'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      <span>{link.name}</span>
                      <ChevronRight size={16} className="text-slate-400" />
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Drawer Actions */}
          <div className="p-5 pb-safe border-t border-slate-200 bg-white space-y-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setIsQuoteModalOpen(true);
              }}
              className="w-full min-h-[46px] py-2.5 px-4 rounded-md bg-[#0E4B75] hover:bg-[#093757] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors"
            >
              <Camera size={16} />
              <span>Request Quote / Nameplate</span>
            </button>

            <a
              href={COMPANY_DETAILS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] py-2.5 px-4 rounded-md bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <MessageSquare size={16} />
              <span>WhatsApp Technical Desk</span>
              <ArrowUpRight size={14} />
            </a>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={COMPANY_DETAILS.primaryTel}
                className="min-h-[40px] px-2.5 py-2 rounded-md border border-slate-200 bg-slate-50 text-slate-700 text-[11px] font-mono font-medium flex items-center justify-center gap-1.5"
                onClick={() => setIsOpen(false)}
              >
                <Phone size={12} className="text-[#0E4B75] shrink-0" />
                <span className="truncate">{COMPANY_DETAILS.formattedPrimaryPhone}</span>
              </a>
              <a
                href={COMPANY_DETAILS.secondaryTel}
                className="min-h-[40px] px-2.5 py-2 rounded-md border border-slate-200 bg-slate-50 text-slate-600 text-[11px] font-mono font-medium flex items-center justify-center gap-1.5"
                onClick={() => setIsOpen(false)}
              >
                <Phone size={12} className="text-slate-400 shrink-0" />
                <span className="truncate">{COMPANY_DETAILS.formattedSecondaryPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Inquiry Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
}
