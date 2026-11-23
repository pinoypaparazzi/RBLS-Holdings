/**
 * Structured data (schema.org) built ONLY from confirmed, supplied facts.
 * No registration numbers, founding dates, founders, ratings or social
 * profiles are included, because none have been confirmed.
 */
import { SITE, REVIEW } from '../config/site';

export function organizationSchema(logoUrl: string) {
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: logoUrl,
    email: SITE.email,
    telephone: SITE.phone.international,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: SITE.email,
      telephone: SITE.phone.international,
      availableLanguage: ['English', 'Chinese', 'Arabic'],
    },
  };

  // The address is added only once it is verified (see REVIEW in site.ts).
  if (REVIEW.addressVerified) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    };
  }

  return org;
}
