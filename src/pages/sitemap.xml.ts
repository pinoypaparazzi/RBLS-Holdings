/**
 * XML sitemap with hreflang alternates, generated at build time.
 * Lists every indexable page in every language. Pages marked noindex
 * (404, form confirmation) are excluded.
 */
import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { PAGE_PATHS } from '../config/sectors';
import { LOCALES, LOCALE_META, localePath, type Lang } from '../i18n';
import { getAllArticles } from '../lib/insights';

interface Entry {
  path: string;
  langs: readonly Lang[];
  lastmod?: Date;
}

const abs = (lang: Lang, path: string) => new URL(localePath(lang, path), SITE.url).href;
const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const entries: Entry[] = PAGE_PATHS.map((path) => ({ path, langs: LOCALES }));

  const articles = await getAllArticles();
  for (const slug of new Set(articles.map((a) => a.slug))) {
    const versions = articles.filter((a) => a.slug === slug);
    const lastmod = versions
      .map((a) => a.entry.data.dateModified ?? a.entry.data.datePublished)
      .filter((d): d is Date => !!d)
      .sort((a, b) => b.getTime() - a.getTime())[0];
    entries.push({ path: `/insights/${slug}/`, langs: versions.map((a) => a.lang), lastmod });
  }

  const urls = entries.flatMap((entry) =>
    entry.langs.map((lang) => {
      const alternates = entry.langs
        .map((alt) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[alt].hreflang}" href="${escapeXml(abs(alt, entry.path))}"/>`)
        .concat(
          entry.langs.includes('en')
            ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(abs('en', entry.path))}"/>`]
            : [],
        )
        .join('\n');
      const lastmod = entry.lastmod ? `\n    <lastmod>${entry.lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
      return `  <url>\n    <loc>${escapeXml(abs(lang, entry.path))}</loc>${lastmod}\n${alternates}\n  </url>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
