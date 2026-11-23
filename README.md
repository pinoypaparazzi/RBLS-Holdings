# RBLS HOLDINGS website

The corporate website of RBLS HOLDINGS, a Philippine-based holding company
being organized. It's a static site built with **Astro** and hosted on
**Netlify**, in English, Simplified Chinese and Arabic. Inquiries go
through **Netlify Forms**.

> **Status:** presentation prototype, not yet launched. All photography is
> temporary stock placeholder imagery (see [Images](#images-and-replacing-them)).
> Before going live, work through the [pre-launch checklist](#pre-launch-checklist).

### Home page layout

The home page follows the approved reference design:

1. A corporate information bar: emblem, wordmark, address, phone and email.
2. A navigation bar with an "Our Businesses" dropdown.
3. A four-panel panoramic hero: energy storage, engineers, a port and the
   city skyline.
4. A six-sector icon strip.
5. A three-column introduction: what RBLS HOLDINGS is, the Chairman's
   message excerpt, and the company's identity.
6. Mission & Vision over a landscape photo, with the latest insights beside
   it.
7. A "Partner With Us" strip.

## What the website includes

All pages exist in three languages: `/en/`, `/zh-cn/` and `/ar/`. Arabic is
laid out right to left.

| Page | Path | Notes |
| --- | --- | --- |
| Home | `/en/` | Hero, introduction, sectors, principles, partnerships, chairman link, insights, call to action |
| About us | `/en/about/` | Includes a "Current status" section saying SEC registration is pending |
| Message from the Chairman | `/en/chairman/` | **Draft**, shown with a "Draft for review" notice. No portrait. |
| Business sectors | `/en/sectors/` + 6 sector pages | Each sector page has a clear "Please note" disclaimer |
| Corporate identity | `/en/corporate-identity/` | Name, emblem, tagline, colour palette |
| Mission & vision | `/en/mission-vision/` | Shown as **proposed** statements |
| Insights | `/en/insights/` + articles | 4 general articles, English only (see below) |
| Contact | `/en/contact/` | Contact details and the inquiry form |
| Privacy policy | `/en/privacy/` | **Draft**, pending legal review |
| Not found (404) | any missing URL | Branded, one per language |

Also included:

- a language switcher
- `sitemap.xml` and `robots.txt`
- canonical and `hreflang` tags
- Open Graph metadata
- structured data: Organization, WebSite, BreadcrumbList and Article
- a favicon and a social-sharing image generated from the official logo

## Project structure

```
assets/logos/            Original logo (never edited; Astro makes optimized copies at build time)
src/config/site.ts       Company details (address, phone, email) and the REVIEW approval switches
src/config/sectors.ts    Sector and article-category identifiers; list of pages for the sitemap
src/i18n/ui/en.ts        ALL English website text
src/i18n/ui/zh-cn.ts     Simplified Chinese text (same structure)
src/i18n/ui/ar.ts        Arabic text (same structure)
src/content/insights/    Articles, one Markdown file each: <language>/<slug>.md
src/components/          Header, footer, language switcher, contact form, etc.
src/layouts/BaseLayout.astro   Page shell: SEO tags, structured data, header and footer
src/pages/[lang]/        Page templates (each one builds all three languages)
src/styles/global.css    Design tokens (brand colours, fonts) and shared styles
netlify.toml             Build settings, redirects, 404 handling, security headers
```

## Running it on your computer

You need Node.js 22.23.4 or newer. Run these in a terminal in this folder:

| Command | What it does |
| --- | --- |
| `npm install` | Installs dependencies (first time, or after pulling changes) |
| `npm run dev` | Live-reloading preview at **http://localhost:4321/en/** |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder at http://localhost:4321/ |

**The contact form can't send anything on your computer.** Netlify Forms
only works on a deployed Netlify site, so locally the form shows its error
message. That's expected and confirms it never fakes a success.

## Contact form: how it works and how to set it up

The form uses **Netlify Forms**. No API keys, passwords or extra services
are needed.

- When the site is deployed, Netlify finds the form (named `inquiry`) and
  stores every submission in the Netlify dashboard.
- The success message appears **only after Netlify confirms** it has
  received the submission. If sending fails, visitors see an error message
  with the email address.
- **Spam protection:** a hidden "honeypot" field that bots fill in and
  people never see, plus Netlify's built-in spam filtering.
- **Validation:** required fields, email format, phone format, a
  20–4,000 character message, and consent to the privacy policy. All of
  these are checked in the browser with accessible error messages. The
  browser also enforces maximum field lengths.
- **Limitation:** Netlify Forms doesn't run your own server-side checks.
  Someone could bypass the browser checks and send a malformed
  submission. It would only land in your Netlify inbox, never on the
  website. Server-side validation would need a Netlify Function, which
  adds code to maintain, so I haven't built it without your approval.

**Setup steps after the first deploy:**

1. In Netlify, open **Forms**. Check that a form called `inquiry`
   appears. If it doesn't, enable form detection under
   *Forms > Form detection* and redeploy.
2. Open **Forms > Form notifications > Add notification > Email
   notification**. Choose the `inquiry` form and enter
   `rbls@rblsholdings.com`.
3. Make sure the `rbls@rblsholdings.com` mailbox actually exists. This
   needs an email service on the `rblsholdings.com` domain (for example
   Google Workspace or Microsoft 365, which usually cost a monthly fee).
4. **Test it:** send a real inquiry from the live site. Confirm that it
   appears under *Forms* in Netlify **and** arrives in the inbox. Check
   the spam folder too.
5. Check your Netlify plan's monthly form-submission limit.

Until step 4 is done, **email delivery has not been verified.**

## Environment variables

None are required. `.env.example` lists the only optional one:

- `PUBLIC_GOOGLE_SITE_VERIFICATION`: the code from Google Search Console's
  "HTML tag" verification method. Set it in the Netlify dashboard under
  *Site configuration > Environment variables*, then redeploy.

Never commit a real `.env` file. `.gitignore` already excludes it.

## Deploying to Netlify

1. Put the project in a Git repository (GitHub, for example) and push it.
2. In Netlify: *Add new site > Import an existing project*, then pick the
   repository. Netlify reads the build settings from `netlify.toml`
   (`npm run build`, publish folder `dist`, Node 24).
3. Deploy, then follow the contact-form setup steps above.

### Domain and DNS

- In Netlify: *Domain management > Add a domain*, then enter
  `rblsholdings.com`. Add `www.rblsholdings.com` as well, and make
  `rblsholdings.com` the primary domain.
- At your domain registrar, add the DNS records Netlify shows you, or
  switch to Netlify DNS. HTTPS is issued automatically.
- If email is hosted on the same domain, keep the email provider's MX,
  SPF and DKIM records when you change DNS.
- The site already uses `https://rblsholdings.com` for canonical links and
  the sitemap. If the domain changes, update `site` in `astro.config.mjs`
  and `url` in `src/config/site.ts`.

### After launch (search engines)

None of this has been done yet:

- verify the site in Google Search Console
- submit `https://rblsholdings.com/sitemap.xml`
- optionally, do the same in Bing Webmaster Tools

## Editing content

- **Company details** (address, phone, email): `src/config/site.ts`.
  Changes appear on every page.
- **Page text:** `src/i18n/ui/en.ts`, then make the same change in
  `zh-cn.ts` and `ar.ts`. Keep the same keys and the same number of list
  items in all three files.
- **Approvals:** in `src/config/site.ts` → `REVIEW`, switch an item to
  `true` once it's approved. Doing so removes the draft notice from that
  page:
  - `chairmanMessageApproved`
  - `missionVisionApproved`
  - `privacyPolicyReviewed`
  - `translationsReviewed`: hides the "translation under review" note in
    the Chinese and Arabic footers
  - `addressVerified`: also adds the address to search-engine data
- **Colours:** `src/styles/global.css` (`--color-navy`, `--color-gold`,
  `--color-ivory`).
- **Home page text:** `landing` in each language file. Mission and vision
  are under `missionVision`.
- **Logo:** the original is `assets/logos/Luxury RBLS Holdings Emblem.png`.
  Never edit it. To swap in a new version, add the file and change the
  import in `src/lib/brand.ts`.

### Images and replacing them

**Every photo on the site is a temporary placeholder.**

- **What they are:** stock photographs from Unsplash, used under the free
  [Unsplash License](https://unsplash.com/license). They're stored in
  `assets/images/placeholders/`, and `CREDITS.md` there lists each one's
  source.
- **What they are not:** they don't show RBLS HOLDINGS facilities, projects,
  staff or offices. A note in the footer says so while any placeholder is
  in use.
- **Not AI-generated:** no AI image generator was available in the
  development environment, so licensed stock photography was used instead.
- **The Chairman's portrait** is an anonymous silhouette, captioned
  "Illustrative image". It is not, and must never be presented as, a photo
  of Ramon Robles.

All photos are referenced in one file, `src/config/images.ts`. To replace
one:

1. Add the authentic photo to `assets/images/`, for example
   `assets/images/final/`. Use JPG or PNG, at least 2000 px wide for
   banners.
2. In `src/config/images.ts`, point the matching `import` at the new file.
3. Update its alt text in all three languages, and set `placeholder: false`.
4. Run `npm run build`. Every page that uses the photo updates, and Astro
   resizes and compresses it automatically.

When no placeholders are left, the footer note disappears automatically.

| Registry key | Used for |
| --- | --- |
| `heroEnergy`, `heroEngineers`, `portDusk`, `skylineSunset` | Home hero panels (`portDusk` is also the Trading sector banner) |
| `energyTanks`, `solarFarm`, `workforceTeam`, `realEstateAerial`, `meeting` | Sector banners and cards |
| `glassBuilding`, `towerFacade` | Home introduction; Corporate Identity and About banners |
| `chairmanPlaceholder` | Chairman portrait. **Replace with an approved photo.** |
| `mountainsDusk` | Mission & Vision |
| `cityNight` | Chairman and Contact banners |
| `documentsReview`, `solarAerial` | Insights banner and article images |

### Translations

The Chinese and Arabic text was **translated for this draft and has not
been reviewed by a professional translator**. Each translated page says so
in its footer. Have a qualified translator review `zh-cn.ts` and `ar.ts`,
then set `REVIEW.translationsReviewed` to `true`.

### Adding an article

1. Create `src/content/insights/en/your-article-slug.md`. Copy the header
   block (`title`, `description`, `category`, `tags`) from an existing
   article.
2. Allowed categories are `investment-business`, `energy-infrastructure`,
   `renewable-energy`, `workforce`, `trade-supply-chain`, `real-estate`
   and `company-news`.
3. Set `datePublished` to the real publication date. The current five
   articles were first published on the prototype site on 2026-11-24.
   Optionally add `image:` (a key from `src/config/images.ts`), or
   `featured: true` to show the article first on the home page.
4. To translate an article, save the translation with the **same file
   name** under `zh-cn/` or `ar/`. The language switcher and search
   engines link the versions together automatically.
5. Untranslated articles appear in the Chinese and Arabic article lists
   with an "English" badge. On those articles, the language switcher leads
   to the Insights page in that language rather than an unrelated page.
6. Add `draft: true` to hide an article.

## Pre-launch checklist

**Company and legal**
- [ ] Confirm the office address may be published (it may be a planned or
      virtual office), then set `REVIEW.addressVerified`.
- [ ] Confirm the telephone number and the `rbls@rblsholdings.com`
      mailbox work.
- [ ] Keep the "SEC registration is pending" wording until registration
      is actually complete, then update the footer and About page text in
      all three language files.
- [ ] Ramon Robles reviews and approves the Chairman's message, then set
      `REVIEW.chairmanMessageApproved`.
- [ ] The company approves the mission and vision, then set
      `REVIEW.missionVisionApproved`.
- [ ] Philippine privacy counsel reviews the privacy policy. Then add the
      Data Protection Officer once appointed, and consider registration
      with the National Privacy Commission if it applies. Finally, set
      `REVIEW.privacyPolicyReviewed`.
- [ ] Have a lawyer review the sector wording, especially:
  - workforce: Department of Migrant Workers (DMW) and Department of
    Labor and Employment (DOLE) licensing
  - energy and renewable energy: Department of Energy (DOE) and Energy
    Regulatory Commission (ERC) rules
  - "Other Investments": SEC rules on soliciting investment
- [ ] Have a professional translator review the Chinese and Arabic text.
- [ ] Review the four articles for accuracy, and decide on publication
      dates and authorship.

**Technical**
- [ ] Deploy to Netlify and connect the domain (see above).
- [ ] Set up form email notifications and **send a real test inquiry**.
- [ ] Check the 404 pages on the live site, e.g. `/en/does-not-exist/`.
- [ ] Verify Google Search Console and submit the sitemap.
- [ ] Replace every placeholder photo in `src/config/images.ts` with
      authentic, approved photography, or review each placeholder
      deliberately. This includes the hero, sector, office and team
      images.
- [ ] Add an approved, authentic portrait of the Chairman, replacing the
      silhouette.
- [ ] Do a final SEO review, and test on real phones, tablets and
      browsers.
