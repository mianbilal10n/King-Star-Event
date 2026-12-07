export type Language = 'en' | 'ur';

export interface BilingualText {
  en: string;
  ur: string;
}

export interface SiteImageAsset {
  id: string;
  url: string;
  alt: BilingualText;
  category: 'hero' | 'stage' | 'floral' | 'lighting' | 'mehndi' | 'table' | 'before';
  objectPosition?: string;
}
