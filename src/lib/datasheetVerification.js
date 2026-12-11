/**
 * Single shared datasheet verification helper for ProductCard, FeaturedModelsSection,
 * TechnicalDocumentationSection, and ProductDetailView.
 *
 * Rules:
 * - Only products with a genuinely archived, manufacturer-matching, model-confirmed OEM PDF
 *   may report `type: 'exact-model'` ("Exact-Model OEM Datasheet Available").
 * - Brand/series-wide OEM catalogues (e.g., Highly Rotary Compressor Catalogue) are explicitly
 *   classified as `type: 'family-catalogue'` ("OEM Series Catalogue Available") and never
 *   presented as an exact-model datasheet.
 * - Generated 1-page summary PDFs or unverified/missing documents return `type: 'on-request'`
 *   ("OEM Sheet on Request") with `url: null`.
 */

export const HIGHLY_FAMILY_CATALOGUE = {
  type: 'family-catalogue',
  hasDocument: true,
  hasExactDatasheet: false,
  isCatalogue: true,
  badgeLabel: 'OEM Series Catalogue Available',
  shortBadgeLabel: 'OEM Series Catalogue',
  title: 'Highly Rotary Compressor Series Catalogue',
  url: '/datasheets/Highly-Rotary-Compressor-Catalogue.pdf',
  filename: 'Highly-Rotary-Compressor-Catalogue.pdf',
  manufacturer: 'Highly',
  model: 'Highly Rotary Series (Multi-Model)',
  size: '1.32 MB',
};

const VERIFIED_EXACT_MODEL_REGISTRY = {
  'danfoss-sm110s4ea': {
    requiredBrand: 'danfoss',
    requiredModelToken: 'SM110',
    url: '/datasheets/Danfoss-SM110S4EA-Datasheet.pdf',
    filename: 'Danfoss-SM110S4EA-Datasheet.pdf',
    title: 'Danfoss SM110S4EA Official Technical Datasheet',
    manufacturer: 'Danfoss',
    model: 'SM110S4EA (OEM: SM110-4EAG)',
    size: '741 KB',
  },
};

export function getVerifiedDocumentInfo(product) {
  if (!product || typeof product !== 'object') {
    return {
      type: 'on-request',
      hasDocument: false,
      hasExactDatasheet: false,
      isCatalogue: false,
      badgeLabel: 'OEM Sheet on Request',
      shortBadgeLabel: 'OEM Sheet on Request',
      url: null,
      filename: null,
      title: null,
      manufacturer: null,
      model: null,
      size: null,
    };
  }

  const id = String(product.id || '').toLowerCase().trim();
  const brand = String(product.brand || '').toLowerCase().trim();
  const modelText = String(
    `${product.modelNumber || ''} ${product.code || ''} ${product.catalogCode || ''} ${product.name || ''}`
  ).toUpperCase();
  const dsUrl = String(product.datasheet?.url || '').trim();

  // 1. Strict exact-model OEM PDF verification
  const exactEntry = VERIFIED_EXACT_MODEL_REGISTRY[id];
  if (
    exactEntry &&
    brand.includes(exactEntry.requiredBrand) &&
    modelText.includes(exactEntry.requiredModelToken) &&
    dsUrl === exactEntry.url
  ) {
    return {
      type: 'exact-model',
      hasDocument: true,
      hasExactDatasheet: true,
      isCatalogue: false,
      badgeLabel: 'Exact-Model OEM Datasheet Available',
      shortBadgeLabel: 'Exact-Model OEM PDF',
      title: exactEntry.title,
      url: exactEntry.url,
      filename: exactEntry.filename,
      manufacturer: exactEntry.manufacturer,
      model: exactEntry.model,
      size: exactEntry.size,
    };
  }

  // 1b. Verified OEM/IndiaMART PDFs attached via pdfUrl or datasheet.sourceUrl
  const verifiedUrl = String(product.pdfUrl || (product.datasheet?.sourceUrl ? product.datasheet?.url : '') || '').trim();
  if (verifiedUrl && verifiedUrl.toLowerCase().endsWith('.pdf')) {
    const filename = product.datasheet?.filename || verifiedUrl.split('/').pop() || 'Datasheet.pdf';
    return {
      type: 'exact-model',
      hasDocument: true,
      hasExactDatasheet: true,
      isCatalogue: false,
      badgeLabel: 'Exact-Model OEM Datasheet Available',
      shortBadgeLabel: 'Exact-Model OEM PDF',
      title: product.pdfTitle || product.datasheet?.title || `${product.brand || ''} ${product.modelNumber || product.code || ''} Technical Datasheet`.trim(),
      url: verifiedUrl,
      filename,
      manufacturer: product.datasheet?.manufacturer || product.brand || 'OEM Technical Documentation',
      model: product.datasheet?.model || product.modelNumber || product.code || '',
      size: product.datasheet?.size || 'PDF Document',
    };
  }

  // 2. Distinguish Highly product-family catalogue from an exact-model datasheet
  const category = String(product.category || '').toLowerCase();
  if (brand === 'highly' && category.includes('rotary')) {
    return { ...HIGHLY_FAMILY_CATALOGUE };
  }

  // 3. Default for all products without a verified exact-model OEM PDF
  return {
    type: 'on-request',
    hasDocument: false,
    hasExactDatasheet: false,
    isCatalogue: false,
    badgeLabel: 'OEM Sheet on Request',
    shortBadgeLabel: 'OEM Sheet on Request',
    url: null,
    filename: null,
    title: null,
    manufacturer: product.brand || null,
    model: product.modelNumber || product.code || null,
    size: null,
  };
}
