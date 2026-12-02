# RBLS Holdings: Product Requirements

Status: updated 2026-11-24 from the owner's master requirements prompt.
The site is built as a working draft. See README.md for the pre-launch
checklist.

## Confirmed by the owner

- Project name: **RBLS HOLDINGS**. A completely separate project from
  AT YOUR SERVICE.
- Deliverable: a multi-page **static corporate website** with an
  inquiry form.
- Technology (approved 2026-11-23): Node.js + Astro (static output),
  Netlify hosting, Netlify Forms.
- Company: a Philippine-based holding company **being organized; SEC
  registration pending**. The website must not imply registration,
  licences, assets, clients, partners or results.
- Chairman: Ramon Robles. His message is a **draft pending his approval**.
  There is no authorized portrait.
- Working contact details (to be verified before launch):
  - Address: Unit 707 One Park Drive, 11th Drive, corner 9th Ave., Taguig,
    1634 Metro Manila, Philippines. This may be a planned or virtual
    office.
  - Telephone: 0917-RBLS-888 (0917-7257-888)
  - Email: rbls@rblsholdings.com
  - Domain: https://rblsholdings.com
- Official logo: `assets/logos/Luxury RBLS Holdings Emblem.png`. Use it
  unaltered.
- Brand colours:
  - Midnight Navy #101F32
  - Champagne Gold #C6A568
  - Warm Ivory #F5F3EE
- Headline: "Building Value. Connecting Opportunities."
- Tagline from the emblem: INVESTMENT • ENERGY • PEOPLE • TRADE • REAL
  ESTATE.
- Intended sectors (eight; added 2026-11-24: Renewable Energy & Solar;
  added 2026-12-02 at the owner's request: Manufacturing, Digital Banking):
  Energy & Infrastructure, Renewable Energy & Solar, Workforce Solutions,
  Trading & Supply Chain, Real Estate, Manufacturing, Digital Banking,
  Other Investments. All are intended, not existing, activities.
- Pages:
  - Home, About, Chairman's Message, Business Sectors (plus 8 sector
    pages), Corporate Identity, Mission & Vision (proposed), Insights,
    Contact, Privacy Policy, 404.
- Languages: English (default), Simplified Chinese (`/zh-cn/`), Arabic
  (`/ar/`, right to left).
- Form fields:
  - full name\*, company, business email\*, contact number,
    country/region, inquiry type\*, message\*, privacy acknowledgement\*
  - submissions go to rbls@rblsholdings.com
- Audience: Filipino businesspeople, private investors, Chinese and
  Middle Eastern businesspeople, institutional partners, suppliers.

- Prototype redesign (2026-11-24): an editorial home page following the
  owner's reference screenshot, with illustrative imagery for the
  Chairman's presentation.
  - The owner authorized AI-generated imagery. None was available in the
    environment, so licensed Unsplash stock photos are used as
    placeholders, listed in `src/config/images.ts`.
  - Placeholders must never be presented as company assets, or as the
    Chairman.
  - All placeholders are to be replaced with authentic photography before
    production.

## Open items (need the owner's action or decision)

- Verify that the address may be published, and that the phone line and
  mailbox work.
- Chairman's approval of his message. Company approval of the mission and
  vision.
- Privacy counsel review. Appoint a Data Protection Officer.
- Professional review of the Chinese and Arabic translations.
- Netlify site creation, domain DNS, form email notification setup, and a
  live test submission.
- The Netlify plan's form submission limits.
- Optional: licensed photography, server-side form validation (would
  need a Netlify Function), and translated articles.
