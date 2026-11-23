import { en, type Dict } from './ui/en';
import { zhCN } from './ui/zh-cn';
import { ar } from './ui/ar';
import type { Lang } from './locales';

export * from './locales';
export type { Dict };

const DICTIONARIES: Record<Lang, Dict> = {
  en,
  'zh-cn': zhCN,
  ar,
};

/** Returns all website text for a language. */
export function getDict(lang: Lang): Dict {
  return DICTIONARIES[lang];
}
