/**
 * Company information used across the whole website.
 *
 * Edit details here ONCE and every page updates. All of this is working
 * information supplied by the owner and must be verified before launch.
 */
export const SITE = {
  name: 'RBLS HOLDINGS',
  /** Production domain. Used for canonical URLs, the sitemap and social tags. */
  url: 'https://rblsholdings.com',
  chairman: 'Ramon Robles',
  email: 'rbls@rblsholdings.com',
  phone: {
    /** Vanity format shown on the site. */
    vanity: '0917-RBLS-888',
    /** Numeric format as supplied. */
    numeric: '0917-7257-888',
    /** International format for overseas visitors. */
    international: '+63 917 725 7888',
    /** Used in tel: links. */
    tel: '+639177257888',
  },
  address: {
    lines: [
      'Unit 707 One Park Drive',
      '11th Drive, corner 9th Ave.',
      'Taguig, 1634 Metro Manila',
      'Philippines',
    ],
    streetAddress: 'Unit 707 One Park Drive, 11th Drive, corner 9th Ave.',
    locality: 'Taguig',
    region: 'Metro Manila',
    postalCode: '1634',
    country: 'PH',
  },
  /** The tagline that appears on the official emblem. */
  tagline: 'INVESTMENT • ENERGY • PEOPLE • TRADE • REAL ESTATE',
} as const;

/**
 * Review and approval switches.
 *
 * While a value is `false`, the website shows an honest "draft / pending"
 * notice on the related page (or leaves the item out of structured data).
 * Change a value to `true` only once the item has actually been approved
 * or verified.
 */
export const REVIEW = {
  /** Chairman has reviewed and approved the message on /chairman/. */
  chairmanMessageApproved: false,
  /** Company has approved the mission and vision statements. */
  missionVisionApproved: false,
  /** Philippine privacy counsel has reviewed the privacy policy. */
  privacyPolicyReviewed: false,
  /** A qualified translator has reviewed the Chinese and Arabic text. */
  translationsReviewed: false,
  /**
   * Office address verified as an address the company may publish.
   * When true, the address is also added to search-engine structured data.
   */
  addressVerified: false,
} as const;
