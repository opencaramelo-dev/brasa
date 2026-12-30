import React, { useEffect, useMemo, useState } from 'react';
import { Search, Shuffle, X } from 'lucide-react';
import type { Lang, Quote } from '../types/quote';
import { getCategories, getQuotes } from '../data/quotes';
import { UI } from '../i18n/translations';
import { QuoteCard } from '../components/QuoteCard';

interface ExplorePageProps {
  lang: Lang;
  initialCategory?: string;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
}

type SortMode = 'recent' | 'alpha' | 'random';

export const ExplorePage: React.FC<ExplorePageProps> = ({
  lang,
  initialCategory = 'ALL',
  favorites,
  onToggleFavorite,
  onCopy,
  onDownload,
  onFocus,
}) => {
  const t = UI[lang].explore;
  const locale = UI[lang].locale;
  const quotes = useMemo(() => getQuotes(lang), [lang]);
  const categories = useMemo(() => getCategories(lang), [lang]);

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'ALL');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('recent');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'ALL');
  }, [initialCategory]);

  const filteredQuotes = useMemo(() => {
    const qLower = query.trim().toLowerCase();

    const list = quotes.filter((item) => {
      if (selectedCategory !== 'ALL' && item.categoryKey !== selectedCategory) {
        return false;
      }
      if (onlyFeatured && !item.featured) {
        return false;
      }
      if (!qLower) return true;
      return (
        item.text.toLowerCase().includes(qLower) ||
        item.author.toLowerCase().includes(qLower) ||
        item.category.toLowerCase().includes(qLower) ||
        item.reflection.toLowerCase().includes(qLower)
      );
    });

    if (sortMode === 'alpha') {
      return [...list].sort((a, b) => a.text.localeCompare(b.text, locale));
    }
    if (sortMode === 'random') {
      const copy = [...list];
      let seed = shuffleSeed + 1;
      for (let i = copy.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [quotes, query, selectedCategory, onlyFeatured, sortMode, shuffleSeed, locale]);

  const hasFilters = Boolean(query || selectedCategory !== 'ALL' || onlyFeatured);

  return (
    <div className="page-stack">
      <header className="page-head fade-in">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p>
          {t.subtitlePrefix} <code>content/frases.md</code>.
        </p>
      </header>

      <section className="toolbar fade-in">
        <div className="toolbar-top">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="icon-btn sm"
                onClick={() => setQuery('')}
                aria-label={t.clearSearch}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="toolbar-controls">
            <button
              type="button"
              className={`chip-btn ${onlyFeatured ? 'is-on' : ''}`}
              onClick={() => setOnlyFeatured((v) => !v)}
            >
              {t.onlyFeatured}
            </button>

            <select
              aria-label={t.sortAria}
              value={sortMode}
              onChange={(e) => {
                const next = e.target.value as SortMode;
                setSortMode(next);
                if (next === 'random') setShuffleSeed((s) => s + 1);
              }}
            >
              <option value="recent">{t.sortRecent}</option>
              <option value="alpha">{t.sortAlpha}</option>
              <option value="random">{t.sortRandom}</option>
            </select>

            <button
              type="button"
              className="btn btn-line btn-sm"
              onClick={() => {
                setSortMode('random');
                setShuffleSeed((s) => s + 1);
              }}
            >
              <Shuffle size={14} /> {t.shuffle}
            </button>
          </div>
        </div>

        <div className="pills-row">
          <button
            type="button"
            className={`pill ${selectedCategory === 'ALL' ? 'is-on' : ''}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            {t.all} <span>{quotes.length}</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              className={`pill ${selectedCategory === cat.key ? 'is-on' : ''}`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              {cat.name} <span>{cat.count}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="results-bar">
        <span>{t.showingOf(filteredQuotes.length, quotes.length)}</span>
        {hasFilters && (
          <button
            type="button"
            className="link-btn"
            onClick={() => {
              setQuery('');
              setSelectedCategory('ALL');
              setOnlyFeatured(false);
            }}
          >
            {t.clearFilters}
          </button>
        )}
      </div>

      {filteredQuotes.length === 0 ? (
        <div className="empty-state fade-in">
          <h3>{t.emptyTitle}</h3>
          <p>{t.emptyDesc}</p>
          <button
            type="button"
            className="btn btn-solid"
            onClick={() => {
              setQuery('');
              setSelectedCategory('ALL');
              setOnlyFeatured(false);
            }}
          >
            {t.showAll}
          </button>
        </div>
      ) : (
        <div className="quotes-grid">
          {filteredQuotes.map((q, idx) => (
            <QuoteCard
              key={q.id}
              lang={lang}
              quote={q}
              index={idx}
              isFavorite={favorites.includes(q.id)}
              onToggleFavorite={onToggleFavorite}
              onCopy={onCopy}
              onDownload={onDownload}
              onFocus={onFocus}
            />
          ))}
        </div>
      )}
    </div>
  );
};
