/**
 * Business sector identifiers. The text for each sector, in each language,
 * lives in src/i18n/ui/*.ts under `sectors.items`.
 */
export const SECTOR_SLUGS = [
  'energy-infrastructure',
  'renewable-energy-solar',
  'workforce-solutions',
  'trading-supply-chain',
  'real-estate',
  'manufacturing',
  'digital-banking',
  'other-investments',
] as const;

export type SectorSlug = (typeof SECTOR_SLUGS)[number];

/** Insight categories. Labels are translated in src/i18n/ui/*.ts. */
export const INSIGHT_CATEGORIES = [
  'investment-business',
  'energy-infrastructure',
  'renewable-energy',
  'workforce',
  'trade-supply-chain',
  'real-estate',
  'company-news',
] as const;

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

/** Language-neutral paths of every regular page (used by the sitemap). */
export const PAGE_PATHS = [
  '/',
  '/about/',
  '/chairman/',
  '/sectors/',
  ...SECTOR_SLUGS.map((slug) => `/sectors/${slug}/`),
  '/corporate-identity/',
  '/mission-vision/',
  '/insights/',
  '/contact/',
  '/privacy/',
];
