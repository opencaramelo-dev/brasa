import React, { useEffect } from 'react';
import { Bookmark, Copy, Download, Shuffle, X } from 'lucide-react';
import type { Lang, Quote } from '../types/quote';
import { UI } from '../i18n/translations';
import { formatDisplayDate } from '../utils/dates';
import { AiBadge } from './AiBadge';
import { AuthorSocialLink } from './AuthorSocialLink';

interface FocusModalProps {
  lang: Lang;
  quote: Quote | null;
  isFavorite: boolean;
  onClose: () => void;
  onShuffle: () => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onToggleFavorite: (id: string) => void;
}

export const FocusModal: React.FC<FocusModalProps> = ({
  lang,
  quote,
  isFavorite,
  onClose,
  onShuffle,
  onCopy,
  onDownload,
  onToggleFavorite,
}) => {
  const t = UI[lang].focus;

  useEffect(() => {
    if (!quote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        onShuffle();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [quote, onClose, onShuffle]);

  if (!quote) return null;

  return (
    <div className="focus" role="dialog" aria-modal="true" aria-label={t.aria}>
      <div className="focus-top">
        <span className="eyebrow">{t.eyebrow}</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label={t.close}>
          <X size={18} />
        </button>
      </div>

      <div className="focus-body fade-in" key={quote.id}>
        <div className="meta-row">
          <span className="meta-line">{quote.category}</span>
          {quote.aiGenerated && <AiBadge lang={lang} />}
        </div>
        <blockquote className="focus-quote">{quote.text}</blockquote>
        <p className="focus-author">
          — {quote.author}
          {quote.date && (
            <>
              <span className="sep">·</span>
              {formatDisplayDate(quote.date, UI[lang].locale)}
            </>
          )}
          {quote.authorSocial && (
            <>
              <span className="sep">·</span>
              <AuthorSocialLink social={quote.authorSocial} />
            </>
          )}
        </p>
        {quote.reflection && (
          <div className="focus-reflection">
            <span className="eyebrow">{t.question}</span>
            <p>{quote.reflection}</p>
          </div>
        )}
      </div>

      <div className="focus-actions">
        <button
          type="button"
          className={`btn btn-line ${isFavorite ? 'is-on' : ''}`}
          onClick={() => onToggleFavorite(quote.id)}
        >
          <Bookmark size={15} fill={isFavorite ? 'currentColor' : 'none'} />
          {isFavorite ? t.saved : t.save}
        </button>
        <button type="button" className="btn btn-line" onClick={() => onCopy(quote)}>
          <Copy size={15} /> {t.copy}
        </button>
        <button type="button" className="btn btn-line" onClick={() => onDownload(quote)}>
          <Download size={15} /> {t.card}
        </button>
        <button type="button" className="btn btn-solid" onClick={onShuffle}>
          <Shuffle size={15} /> {t.next}
        </button>
      </div>

      <p className="focus-hint">
        <kbd>{t.hintSpace}</kbd> / <kbd>→</kbd> {t.hintSort} · <kbd>Esc</kbd> {t.hintExit}
      </p>
    </div>
  );
};
