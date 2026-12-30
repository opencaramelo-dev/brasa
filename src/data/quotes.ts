import rawMarkdown from '../../content/frases.md?raw';
import type { AuthorSocial, CategoryInfo, Keyword, Lang, Quote } from '../types/quote';
import { BRAND } from '../brand';
import {
  CATEGORY_TRANSLATIONS,
  QUOTE_TRANSLATIONS,
  STOPWORDS_BY_LANG,
} from '../i18n/translations';

export const CONTACT_EMAIL = BRAND.email;

interface RawQuote {
  id: string;
  index: number;
  text: string;
  author: string;
  authorSocial?: AuthorSocial;
  categoryKey: string;
  date: string;
  featured: boolean;
  aiGenerated: boolean;
  reflection: string;
}

function buildSocialUrl(network: string, handle: string): string | undefined {
  const user = handle.replace(/^@+/, '').trim();
  if (!user) return undefined;
  const net = network.toLowerCase();
  if (net.includes('linkedin')) return `https://www.linkedin.com/in/${user}/`;
  if (net.includes('instagram')) return `https://www.instagram.com/${user}/`;
  if (net === 'x' || net.includes('twitter')) return `https://x.com/${user}`;
  if (net.includes('threads')) return `https://www.threads.net/@${user}`;
  if (net.includes('bluesky')) return `https://bsky.app/profile/${user}`;
  if (net.includes('github')) return `https://github.com/${user}`;
  if (net.includes('tiktok')) return `https://www.tiktok.com/@${user}`;
  if (net.includes('youtube')) return `https://www.youtube.com/@${user}`;
  return undefined;
}

function parseAuthorSocial(raw: string): AuthorSocial | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const m1 = trimmed.match(/^(.+?)\s*\((@?[^)]+)\)$/);
  if (m1) {
    const first = m1[1].trim();
    const second = m1[2].trim();
    const firstIsHandle = first.startsWith('@');
    const network = firstIsHandle ? second : first;
    const rawHandle = firstIsHandle ? first : second;
    const handle = rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`;
    return { network, handle, url: buildSocialUrl(network, handle) };
  }
  return { network: 'Social', handle: trimmed.startsWith('@') ? trimmed : `@${trimmed}` };
}

function slugify(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);
}

function parseQuotesMarkdown(markdown: string): RawQuote[] {
  const blocks = markdown.split(/^##\s+/m).slice(1);
  const parsed: RawQuote[] = [];

  blocks.forEach((block, idx) => {
    const lines = block
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const text = (lines[0] || '').trim();
    if (!text) return;

    let author: string = BRAND.name;
    let authorSocial: AuthorSocial | undefined;
    let categoryKey = 'Inspiração';
    let date = '2026-01-01';
    let featured = false;
    let aiGenerated = false;
    let reflection = '';

    for (const line of lines.slice(1)) {
      const clean = line.replace(/^[-*]\s*/, '');
      const match =
        clean.match(/^\*\*([^*]+?):\*\*\s*(.+)$/) ||
        clean.match(/^([^:]+):\s*(.+)$/);
      if (!match) continue;
      const key = match[1].trim().toLowerCase();
      const val = match[2].trim();

      if (key === 'autor' || key === 'author') author = val;
      else if (key === 'rede' || key === 'social') authorSocial = parseAuthorSocial(val);
      else if (key === 'categoria' || key === 'category') categoryKey = val;
      else if (key === 'data' || key === 'date') date = val;
      else if (key === 'destaque' || key === 'featured') {
        featured = /^(sim|true|yes|1)$/i.test(val);
      } else if (key === 'ia' || key === 'ai') {
        aiGenerated = /^(sim|true|yes|1)$/i.test(val);
      } else if (
        key === 'reflexão' ||
        key === 'reflexao' ||
        key === 'reflection'
      ) {
        reflection = val;
      }
    }

    parsed.push({
      id: `${idx + 1}-${slugify(text)}`,
      index: idx + 1,
      text,
      author,
      authorSocial,
      categoryKey,
      date,
      featured,
      aiGenerated,
      reflection,
    });
  });

  return parsed;
}

const RAW_QUOTES: RawQuote[] = parseQuotesMarkdown(rawMarkdown);

function localizeQuote(raw: RawQuote, lang: Lang): Quote {
  const catMeta = CATEGORY_TRANSLATIONS[raw.categoryKey]?.[lang];
  const translated = lang === 'pt-br' ? undefined : QUOTE_TRANSLATIONS[raw.index]?.[lang];
  return {
    id: raw.id,
    index: raw.index,
    text: translated?.text || raw.text,
    author: translated?.author || raw.author,
    authorSocial: raw.authorSocial,
    categoryKey: raw.categoryKey,
    category: catMeta?.name || raw.categoryKey,
    date: raw.date,
    featured: raw.featured,
    aiGenerated: raw.aiGenerated,
    reflection: translated?.reflection || raw.reflection,
  };
}

const QUOTES_CACHE: Record<Lang, Quote[]> = {
  'pt-br': RAW_QUOTES.map((q) => localizeQuote(q, 'pt-br')),
  'en-us': RAW_QUOTES.map((q) => localizeQuote(q, 'en-us')),
  es: RAW_QUOTES.map((q) => localizeQuote(q, 'es')),
};

export function getQuotes(lang: Lang): Quote[] {
  return QUOTES_CACHE[lang];
}

function buildCategories(lang: Lang): CategoryInfo[] {
  const counts = new Map<string, number>();
  for (const q of RAW_QUOTES) {
    counts.set(q.categoryKey, (counts.get(q.categoryKey) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([key, count]) => {
      const meta = CATEGORY_TRANSLATIONS[key]?.[lang];
      return {
        key,
        name: meta?.name || key,
        count,
        description:
          meta?.description ||
          (lang === 'en-us'
            ? 'Curated thoughts to brighten your day.'
            : lang === 'es'
            ? 'Pensamientos curados para iluminar tu día.'
            : 'Pensamentos curados para iluminar o seu dia.'),
      };
    })
    .sort((a, b) => b.count - a.count);
}

const CATEGORIES_CACHE: Record<Lang, CategoryInfo[]> = {
  'pt-br': buildCategories('pt-br'),
  'en-us': buildCategories('en-us'),
  es: buildCategories('es'),
};

export function getCategories(lang: Lang): CategoryInfo[] {
  return CATEGORIES_CACHE[lang];
}

function localeFor(lang: Lang): string {
  return lang === 'en-us' ? 'en-US' : lang === 'es' ? 'es-ES' : 'pt-BR';
}

function buildKeywords(lang: Lang): Keyword[] {
  const locale = localeFor(lang);
  const stopwords = STOPWORDS_BY_LANG[lang];
  const quotes = QUOTES_CACHE[lang];
  const map = new Map<string, Set<string>>();

  const add = (word: string, id: string) => {
    if (!map.has(word)) map.set(word, new Set());
    map.get(word)!.add(id);
  };

  for (const q of quotes) {
    const tokens = (q.text.match(/\p{L}+/gu) || []).map((w) => w.toLocaleLowerCase(locale));
    for (const w of tokens) {
      if (w.length >= 5 && !stopwords.has(w)) add(w, q.id);
    }
    const catWords = (q.category.match(/\p{L}+/gu) || []).map((w) => w.toLocaleLowerCase(locale));
    for (const cw of catWords) {
      if (cw.length >= 2) add(cw, q.id);
    }
  }

  return Array.from(map.entries())
    .map(([word, ids]) => ({ word, quoteIds: Array.from(ids) }))
    .sort(
      (a, b) =>
        b.quoteIds.length - a.quoteIds.length || a.word.localeCompare(b.word, locale)
    );
}

const KEYWORDS_CACHE: Record<Lang, Keyword[]> = {
  'pt-br': buildKeywords('pt-br'),
  'en-us': buildKeywords('en-us'),
  es: buildKeywords('es'),
};

export function getKeywords(lang: Lang): Keyword[] {
  return KEYWORDS_CACHE[lang];
}

export function getQuoteById(lang: Lang, id: string): Quote | undefined {
  return QUOTES_CACHE[lang].find((q) => q.id === id);
}

export function getQuoteForWord(
  lang: Lang,
  word: string,
  excludeId?: string
): Quote | undefined {
  const kw = KEYWORDS_CACHE[lang].find((k) => k.word === word);
  if (!kw) return undefined;
  const pool =
    kw.quoteIds.length > 1 ? kw.quoteIds.filter((id) => id !== excludeId) : kw.quoteIds;
  const id = pool[Math.floor(Math.random() * pool.length)];
  return getQuoteById(lang, id);
}

export function getQuoteOfTheDay(lang: Lang, date = new Date()): Quote {
  const quotes = QUOTES_CACHE[lang];
  if (quotes.length === 0) {
    return {
      id: 'fallback',
      index: 1,
      text: 'Comece hoje com calma, clareza e propósito.',
      author: BRAND.name,
      categoryKey: 'Inspiração',
      category: 'Inspiração',
      date: date.toISOString().slice(0, 10),
      featured: true,
      aiGenerated: false,
      reflection: '',
    };
  }
  const utcDays = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  const idx = ((utcDays % quotes.length) + quotes.length) % quotes.length;
  return quotes[idx];
}

export function getRandomQuote(lang: Lang, excludeId?: string): Quote {
  const quotes = QUOTES_CACHE[lang];
  if (quotes.length <= 1) return getQuoteOfTheDay(lang);
  const pool = excludeId ? quotes.filter((q) => q.id !== excludeId) : quotes;
  return pool[Math.floor(Math.random() * pool.length)];
}
