import React from 'react';
import { Bookmark, Copy, Download, Maximize2 } from 'lucide-react';
import type { Lang, Quote } from '../types/quote';
import { UI } from '../i18n/translations';
import { formatDisplayDate } from '../utils/dates';
import { AiBadge } from './AiBadge';
import { AuthorSocialLink } from './AuthorSocialLink';

interface QuoteCardProps {
  lang: Lang;
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
  index?: number;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  lang,
  quote,
  isFavorite,
  onToggleFavorite,
  onCopy,
  onDownload,
  onFocus,
  index = 0,
}) => {
  const t = UI[lang].card;
  const dateLabel = formatDisplayDate(quote.date, UI[lang].locale);

  return (
    <article
      className="quote-card fade-in"
      style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}
    >
      <div className="quote-card-top">
        <span className="meta-line">
          {quote.category}
          {quote.featured && (
            <>
              <span className="sep">·</span>
              {t.featured}
            </>
          )}
        </span>
        <div className="quote-card-meta-right">
          {quote.aiGenerated && <AiBadge lang={lang} />}
          <span className="quote-card-num">#{String(quote.index).padStart(2, '0')}</span>
        </div>
      </div>

      <blockquote className="quote-card-text">{quote.text}</blockquote>

      {quote.reflection && <p className="quote-card-reflection">{quote.reflection}</p>}

      <div className="quote-card-footer">
        <div className="quote-card-byline">
          <span className="quote-card-author">— {quote.author}</span>
          <div className="quote-card-submeta">
            {dateLabel && <span className="quote-card-date">{dateLabel}</span>}
            {quote.authorSocial && <AuthorSocialLink social={quote.authorSocial} />}
          </div>
        </div>
        <div className="quote-card-actions">
          <button
            type="button"
            className={`icon-btn sm ${isFavorite ? 'is-on' : ''}`}
            onClick={() => onToggleFavorite(quote.id)}
            title={isFavorite ? t.removeSaved : t.save}
            aria-label={isFavorite ? t.removeSaved : t.save}
          >
            <Bookmark size={15} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="icon-btn sm"
            onClick={() => onCopy(quote)}
            title={t.copy}
            aria-label={t.copy}
          >
            <Copy size={15} />
          </button>
          <button
            type="button"
            className="icon-btn sm"
            onClick={() => onDownload(quote)}
            title={t.download}
            aria-label={t.download}
          >
            <Download size={15} />
          </button>
          <button
            type="button"
            className="icon-btn sm"
            onClick={() => onFocus(quote)}
            title={t.focus}
            aria-label={t.focus}
          >
            <Maximize2 size={15} />
          </button>
        </div>
      </div>
    </article>
  );
};
