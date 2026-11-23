import { getCollection, type CollectionEntry } from 'astro:content';
import { isLang, type Lang } from '../i18n';

export interface Article {
  entry: CollectionEntry<'insights'>;
  lang: Lang;
  slug: string;
}

/** Every published article, in every language. */
export async function getAllArticles(): Promise<Article[]> {
  const entries = await getCollection('insights', ({ data }) => !data.draft);
  return entries
    .map((entry) => {
      const [lang, ...rest] = entry.id.split('/');
      return { entry, lang: lang as Lang, slug: rest.join('/') };
    })
    .filter((article) => isLang(article.lang) && article.slug)
    .sort((a, b) => {
      if (a.entry.data.featured !== b.entry.data.featured) return a.entry.data.featured ? -1 : 1;
      const da = a.entry.data.datePublished?.getTime() ?? 0;
      const db = b.entry.data.datePublished?.getTime() ?? 0;
      return db - da || a.entry.data.title.localeCompare(b.entry.data.title);
    });
}

/**
 * Articles to list on a language's Insights page: the translation when it
 * exists, otherwise the English original (flagged with `isFallback`).
 */
export async function getArticlesForLang(lang: Lang) {
  const all = await getAllArticles();
  const slugs = [...new Set(all.map((a) => a.slug))];
  return slugs
    .map((slug) => {
      const own = all.find((a) => a.slug === slug && a.lang === lang);
      const english = all.find((a) => a.slug === slug && a.lang === 'en');
      const article = own ?? english;
      return article ? { article, isFallback: !own } : undefined;
    })
    .filter((item): item is { article: Article; isFallback: boolean } => !!item);
}

export function languagesForSlug(all: Article[], slug: string): Lang[] {
  return all.filter((a) => a.slug === slug).map((a) => a.lang);
}

/** Approximate reading time in minutes. */
export function readingMinutes(body: string | undefined, lang: Lang): number {
  const text = body ?? '';
  const units = lang === 'zh-cn' ? text.replace(/\s/g, '').length / 400 : text.split(/\s+/).length / 220;
  return Math.max(1, Math.round(units));
}

export function formatDate(date: Date, lang: Lang): string {
  const locale = lang === 'zh-cn' ? 'zh-CN' : lang === 'ar' ? 'ar' : 'en-PH';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'Asia/Manila' }).format(date);
}
