export interface Language {
  code: string;
  name: string;
}

export const LANGUAGES: Language[] = [
  { code: 'ne', name: 'Nepali' },
  { code: 'en', name: 'English' },
  { code: 'zh-CN', name: 'Chinese Simplified' },
  { code: 'de', name: 'German' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'hi', name: 'Hindi' },
  { code: 'fr', name: 'French' },
  { code: 'es', name: 'Spanish' },
  { code: 'ar', name: 'Arabic' },
];

export interface TranslationResult {
  text: string;
  service: 'gemini' | 'mymemory';
  isTruncated: boolean;
}
