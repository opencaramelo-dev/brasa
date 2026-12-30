export type Lang = 'pt-br' | 'en-us' | 'es';

export type PageId =
  | 'inicio'
  | 'explorar'
  | 'poemas'
  | 'favoritos'
  | 'rss'
  | 'enviar'
  | 'sobre'
  | 'termos'
  | 'privacidade';

export type ThemeMode = 'light' | 'dark' | 'win98' | 'linux';

export interface AuthorSocial {
  network: string;
  handle: string;
  url?: string;
}

export interface Quote {
  id: string;
  index: number;
  text: string;
  author: string;
  authorSocial?: AuthorSocial;
  /** Canonical category key (from Markdown) used for filtering across languages. */
  categoryKey: string;
  /** Localized category display label. */
  category: string;
  date: string;
  featured: boolean;
  aiGenerated: boolean;
  reflection: string;
}

export interface CategoryInfo {
  key: string;
  name: string;
  count: number;
  description: string;
}

export interface Keyword {
  word: string;
  quoteIds: string[];
}

export interface Poem {
  id: string;
  title: string;
  author: string;
  authorSocial?: AuthorSocial;
  date: string;
  category: string;
  aiGenerated: boolean;
  stanzas: string[];
}
