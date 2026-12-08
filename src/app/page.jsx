import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import TrustStripSection from '@/components/home/TrustStripSection';
import NameplateMatchingSection from '@/components/home/NameplateMatchingSection';
import CompressorCategoriesSection from '@/components/home/CompressorCategoriesSection';
import FeaturedModelsSection from '@/components/home/FeaturedModelsSection';
import MatchingProcessSection from '@/components/home/MatchingProcessSection';
import ApplicationsSection from '@/components/home/ApplicationsSection';
import TechnicalDocumentationSection from '@/components/home/TechnicalDocumentationSection';
import AboutSection from '@/components/home/AboutSection';
import HomeQuoteSection from '@/components/home/HomeQuoteSection';

import { generateSEO } from '@/utils/seo';

export const metadata = generateSEO({
  title: 'Refurbished AC Compressors & Industrial HVAC Sourcing Mumbai',
  description: 'Specialized B2B supplier of replacement and refurbished scroll, rotary, and reciprocating AC compressors in Mumbai, India. Fast freight dispatch and displacement matching.',
  path: '/',
});

export default function HomePage() {
  return (
    <div className="bg-[#F8F8F6] text-[#0F172A] min-h-screen">
      {/* 02. HERO: Editorial B2B Compressor Sourcing & Representative Stage */}
      <HeroSection />

      {/* 03. TRUST STRIP: Verifiable Sourcing Capabilities */}
      <TrustStripSection />

      {/* 04. FINDER & MATCHING: Model Search + Nameplate Photo Upload */}
      <NameplateMatchingSection />

      {/* 05. CATEGORIES: Four Core Compressor Architectures */}
      <CompressorCategoriesSection />

      {/* 06. FEATURED MODELS: Verified Catalogue References */}
      <FeaturedModelsSection />

      {/* 07. HOW MODEL MATCHING WORKS: 3-Step Technical Sequence */}
      <MatchingProcessSection />

      {/* 08. COMMERCIAL APPLICATIONS: Image-Led Facilities Served */}
      <ApplicationsSection />

      {/* 09. TECHNICAL DOCUMENTATION: OEM Datasheets & Specs */}
      <TechnicalDocumentationSection />

      {/* 10. ABOUT Z COOL: Concise Mumbai Technical Desk Intro */}
      <AboutSection />

      {/* 11. FINAL CONTACT CTA: Quote, Nameplate & WhatsApp Desk */}
      <HomeQuoteSection />
    </div>
  );
}
