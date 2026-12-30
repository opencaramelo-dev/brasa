import React, { useMemo, useState } from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import type { Lang, PageId, Poem } from '../types/quote';
import type { SubmitMode } from '../components/SubmitFabModal';
import { getPoems } from '../data/poems';
import { formatDisplayDate } from '../utils/dates';
import { UI } from '../i18n/translations';
import { AiBadge } from '../components/AiBadge';
import { AuthorSocialLink } from '../components/AuthorSocialLink';

interface PoemsPageProps {
  lang: Lang;
  onNavigate: (page: PageId, categoryKey?: string, submitMode?: SubmitMode) => void;
  onNotify: (msg: string) => void;
}

type PoemFilter = 'all' | 'community' | 'ai';

export const PoemsPage: React.FC<PoemsPageProps> = ({ lang, onNavigate, onNotify }) => {
  const t = UI[lang].poems;
  const locale = UI[lang].locale;
  const poems = useMemo(() => getPoems(lang), [lang]);
  const [filter, setFilter] = useState<PoemFilter>('all');

  const counts = useMemo(
    () => ({
      all: poems.length,
      community: poems.filter((p) => !p.aiGenerated).length,
      ai: poems.filter((p) => p.aiGenerated).length,
    }),
    [poems]
  );

  const filtered = useMemo(() => {
    if (filter === 'community') return poems.filter((p) => !p.aiGenerated);
    if (filter === 'ai') return poems.filter((p) => p.aiGenerated);
    return poems;
  }, [poems, filter]);

  const handleCopyPoem = async (poem: Poem) => {
    const text = `${poem.title}\n\n${poem.stanzas.join('\n\n')}\n\n— ${poem.author}`;
    try {
      await navigator.clipboard.writeText(text);
      onNotify(t.copied);
    } catch {
      onNotify(UI[lang].toasts.copyFailed);
    }
  };

  return (
    <div className="page-stack">
      <header className="page-head fade-in">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      <div className="poems-toolbar fade-in">
        <div className="pills-row">
          <button
            type="button"
            className={`pill ${filter === 'all' ? 'is-on' : ''}`}
            onClick={() => setFilter('all')}
          >
            {t.filterAll} <span>{counts.all}</span>
          </button>
          <button
            type="button"
            className={`pill ${filter === 'community' ? 'is-on' : ''}`}
            onClick={() => setFilter('community')}
          >
            {t.filterCommunity} <span>{counts.community}</span>
          </button>
          <button
            type="button"
            className={`pill ${filter === 'ai' ? 'is-on' : ''}`}
            onClick={() => setFilter('ai')}
          >
            {t.filterAi} <span>{counts.ai}</span>
          </button>
        </div>

        <button
          type="button"
          className="btn btn-line btn-sm"
          onClick={() => onNavigate('enviar', undefined, 'poem')}
        >
          {t.submitCta} <ArrowRight size={14} />
        </button>
      </div>

      <div className="poems-grid">
        {filtered.map((poem, idx) => (
          <article
            key={poem.id}
            className="poem-card fade-in"
            style={{ animationDelay: `${Math.min(idx * 50, 260)}ms` }}
          >
            <header className="poem-head">
              <div className="poem-meta">
                <span className="meta-line">
                  {poem.category}
                  {poem.date && (
                    <>
                      <span className="sep">·</span>
                      {formatDisplayDate(poem.date, locale)}
                    </>
                  )}
                </span>
                {poem.aiGenerated && <AiBadge lang={lang} />}
              </div>
              <h2>{poem.title}</h2>
            </header>

            <div className="poem-body">
              {poem.stanzas.map((stanza, sIdx) => (
                <p key={sIdx} className="poem-stanza">
                  {stanza}
                </p>
              ))}
            </div>

            <footer className="poem-footer">
              <div className="quote-card-byline">
                <span className="poem-author">— {poem.author}</span>
                {poem.authorSocial && <AuthorSocialLink social={poem.authorSocial} />}
              </div>
              <button
                type="button"
                className="chip-btn"
                onClick={() => handleCopyPoem(poem)}
              >
                <Copy size={13} /> {t.copy}
              </button>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
};
