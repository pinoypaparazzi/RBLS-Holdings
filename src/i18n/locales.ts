/**
 * Supported languages. URLs are /en/, /zh-cn/ and /ar/.
 */
export const LOCALES = ['en', 'zh-cn', 'ar'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'en';

export interface LocaleMeta {
  /** Name of the language, written in that language. */
  label: string;
  /** Short label for the language switcher. */
  short: string;
  /** Value for <html lang>. */
  htmlLang: string;
  /** Value for hreflang links and the sitemap. */
  hreflang: string;
  dir: 'ltr' | 'rtl';
  /** Open Graph locale. */
  ogLocale: string;
}

export const LOCALE_META: Record<Lang, LocaleMeta> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', hreflang: 'en', dir: 'ltr', ogLocale: 'en_PH' },
  'zh-cn': { label: '简体中文', short: '中文', htmlLang: 'zh-CN', hreflang: 'zh-CN', dir: 'ltr', ogLocale: 'zh_CN' },
  ar: { label: 'العربية', short: 'عربي', htmlLang: 'ar', hreflang: 'ar', dir: 'rtl', ogLocale: 'ar_AR' },
};

export function isLang(value: string | undefined): value is Lang {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/**
 * Builds a site path for a language. `path` is language-neutral and must
 * start and end with "/", e.g. localePath('ar', '/about/') -> '/ar/about/'.
 */
export function localePath(lang: Lang, path = '/'): string {
  return `/${lang}${path}`;
}

/** getStaticPaths helper: one page per language. */
export function langStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}
