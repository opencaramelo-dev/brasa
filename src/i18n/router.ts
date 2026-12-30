import type { Lang, PageId } from '../types/quote';
import { getCookie, setCookie } from '../utils/cookies';

const PAGE_SLUGS: Record<Lang, Record<PageId, string>> = {
  'pt-br': {
    inicio: '',
    explorar: 'explorar',
    poemas: 'poemas',
    favoritos: 'salvas',
    rss: 'rss',
    enviar: 'enviar',
    sobre: 'sobre',
    termos: 'termos',
    privacidade: 'privacidade',
  },
  'en-us': {
    inicio: '',
    explorar: 'explore',
    poemas: 'poems',
    favoritos: 'saved',
    rss: 'rss',
    enviar: 'submit',
    sobre: 'about',
    termos: 'terms',
    privacidade: 'privacy',
  },
  es: {
    inicio: '',
    explorar: 'explorar',
    poemas: 'poemas',
    favoritos: 'guardadas',
    rss: 'rss',
    enviar: 'enviar',
    sobre: 'acerca',
    termos: 'terminos',
    privacidade: 'privacidad',
  },
};

const SLUG_TO_PAGE: Record<string, PageId> = {
  '': 'inicio',
  inicio: 'inicio',
  home: 'inicio',
  explorar: 'explorar',
  explore: 'explorar',
  poemas: 'poemas',
  poems: 'poemas',
  favoritos: 'favoritos',
  salvas: 'favoritos',
  saved: 'favoritos',
  favorites: 'favoritos',
  guardadas: 'favoritos',
  rss: 'rss',
  enviar: 'enviar',
  submit: 'enviar',
  sobre: 'sobre',
  about: 'sobre',
  acerca: 'sobre',
  termos: 'termos',
  terms: 'termos',
  terminos: 'termos',
  privacidade: 'privacidade',
  privacy: 'privacidade',
  privacidad: 'privacidade',
};

const LANG_PREFIX_MAP: Record<string, Lang> = {
  'pt-br': 'pt-br',
  'pt-nr': 'pt-br',
  pt: 'pt-br',
  'en-us': 'en-us',
  en: 'en-us',
  us: 'en-us',
  use: 'en-us',
  es: 'es',
  'es-es': 'es',
  'es-la': 'es',
};

export function detectDefaultLang(): Lang {
  const saved = getCookie('brasa_lang');
  if (saved === 'pt-br' || saved === 'en-us' || saved === 'es') return saved;
  if (typeof navigator !== 'undefined') {
    const nav = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
    if (nav.startsWith('pt')) return 'pt-br';
    if (nav.startsWith('es')) return 'es';
    if (nav.startsWith('en')) return 'en-us';
  }
  return 'pt-br';
}

export function saveLangPref(lang: Lang): void {
  setCookie('brasa_lang', lang);
}

export function buildPath(lang: Lang, page: PageId, quoteId?: string): string {
  const slug = PAGE_SLUGS[lang][page];
  const base = slug ? `/${lang}/${slug}` : `/${lang}`;
  return quoteId ? `${base}?q=${encodeURIComponent(quoteId)}` : base;
}

export function parseRoute(
  pathname = typeof window !== 'undefined' ? window.location.pathname : '/pt-br',
  search = typeof window !== 'undefined' ? window.location.search : '',
  hash = typeof window !== 'undefined' ? window.location.hash : ''
): { lang: Lang; page: PageId; quoteId?: string; canonicalPath: string } {
  const segments = pathname
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);

  let lang: Lang;
  let pageSegment = '';

  const firstLower = (segments[0] || '').toLowerCase();
  if (firstLower && firstLower in LANG_PREFIX_MAP) {
    lang = LANG_PREFIX_MAP[firstLower];
    pageSegment = (segments[1] || '').toLowerCase();
  } else {
    lang = detectDefaultLang();
    pageSegment = firstLower;
  }

  let page: PageId = SLUG_TO_PAGE[pageSegment] || 'inicio';
  const searchParams = new URLSearchParams(search || '');
  let quoteId = searchParams.get('q') || undefined;

  // Backwards compatibility with legacy hash links (e.g. /#explorar?q=...)
  if (hash && hash.length > 1) {
    const rawHash = hash.replace(/^#\/?/, '');
    const [hashPath, hashQuery] = rawHash.split('?');
    const hashLower = (hashPath || '').toLowerCase();
    if (hashLower in SLUG_TO_PAGE) {
      page = SLUG_TO_PAGE[hashLower];
    }
    if (!quoteId && hashQuery) {
      quoteId = new URLSearchParams(hashQuery).get('q') || undefined;
    }
  }

  const canonicalPath = buildPath(lang, page, quoteId);
  return { lang, page, quoteId, canonicalPath };
}
