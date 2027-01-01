import { withEnglishFallback } from './fallback';
import type { Language } from './types';
import en from './guide/en.json';
import ja from './guide/ja.json';
import ru from './guide/ru.json';
import zh from './guide/zh.json';

export type GuideChapterId = keyof typeof en.chapters;
export type GuideImage = keyof typeof en.captions;

const guides = {
  en,
  ja: withEnglishFallback(ja, en, 'ja.guide'),
  ru: withEnglishFallback(ru, en, 'ru.guide'),
  zh: withEnglishFallback(zh, en, 'zh.guide'),
} satisfies Record<Language, typeof en>;

export function clientGuide(language: Language) {
  return guides[language];
}
