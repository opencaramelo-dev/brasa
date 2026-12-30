import React, { useMemo } from 'react';
import { ArrowRight, Download, Trash2 } from 'lucide-react';
import type { Lang, PageId, Quote } from '../types/quote';
import { getQuotes } from '../data/quotes';
import { BRAND } from '../brand';
import { UI } from '../i18n/translations';
import { QuoteCard } from '../components/QuoteCard';

interface FavoritesPageProps {
  lang: Lang;
  favorites: string[];
  streak: number;
  totalVisits: number;
  onToggleFavorite: (id: string) => void;
  onClearFavorites: () => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
  onNavigate: (page: PageId) => void;
  onNotify: (msg: string) => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  lang,
  favorites,
  streak,
  totalVisits,
  onToggleFavorite,
  onClearFavorites,
  onCopy,
  onDownload,
  onFocus,
  onNavigate,
  onNotify,
}) => {
  const t = UI[lang].favorites;
  const quotes = useMemo(() => getQuotes(lang), [lang]);

  const favoriteQuotes = useMemo(
    () => quotes.filter((q) => favorites.includes(q.id)),
    [quotes, favorites]
  );

  const handleExportMarkdown = () => {
    if (favoriteQuotes.length === 0) return;
    const md = [
      `# ${t.mdHeader} — ${BRAND.name}`,
      '',
      ...favoriteQuotes.flatMap((q) => [
        `## ${q.text}`,
        `- **${t.mdAuthor}:** ${q.author}`,
        `- **${t.mdCategory}:** ${q.category}`,
        q.reflection ? `- **${t.mdReflection}:** ${q.reflection}` : '',
        '',
      ]),
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${BRAND.slug}-saved-${lang}.md`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(t.mdDownloaded);
  };

  return (
    <div className="page-stack">
      <header className="page-head fade-in">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      <section className="stats-row cols-3 fade-in">
        <div className="stat">
          <strong>{favoriteQuotes.length}</strong>
          <span>{favoriteQuotes.length === 1 ? t.savedOne : t.savedMany}</span>
        </div>
        <div className="stat">
          <strong>{streak}</strong>
          <span>{streak === 1 ? t.streakOne : t.streakMany}</span>
        </div>
        <div className="stat">
          <strong>{totalVisits}</strong>
          <span>{totalVisits === 1 ? t.visitOne : t.visitMany}</span>
        </div>
      </section>

      {favoriteQuotes.length > 0 && (
        <div className="results-bar">
          <span>
            <strong>{favoriteQuotes.length}</strong>{' '}
            {favoriteQuotes.length === 1 ? t.keptOne : t.keptMany}
          </span>
          <div className="inline-actions">
            <button type="button" className="btn btn-line btn-sm" onClick={handleExportMarkdown}>
              <Download size={14} /> {t.exportMd}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClearFavorites}>
              <Trash2 size={14} /> {t.clearAll}
            </button>
          </div>
        </div>
      )}

      {favoriteQuotes.length === 0 ? (
        <div className="empty-state fade-in">
          <h3>{t.emptyTitle}</h3>
          <p>{t.emptyDesc}</p>
          <button type="button" className="btn btn-solid" onClick={() => onNavigate('explorar')}>
            {t.exploreBtn} <ArrowRight size={15} />
          </button>
        </div>
      ) : (
        <div className="quotes-grid">
          {favoriteQuotes.map((q, idx) => (
            <QuoteCard
              key={q.id}
              lang={lang}
              quote={q}
              index={idx}
              isFavorite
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
