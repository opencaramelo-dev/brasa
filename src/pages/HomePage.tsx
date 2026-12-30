import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Copy,
  Download,
  Maximize2,
  RotateCcw,
  Shuffle,
  X,
} from 'lucide-react';
import type { Lang, PageId, Quote } from '../types/quote';
import {
  CONTACT_EMAIL,
  getCategories,
  getKeywords,
  getQuoteForWord,
  getQuotes,
} from '../data/quotes';
import { getPoems } from '../data/poems';
import { formatDisplayDate } from '../utils/dates';
import { BRAND } from '../brand';
import { UI } from '../i18n/translations';
import { QuoteCard } from '../components/QuoteCard';
import { WordField } from '../components/WordField';
import { SubmitFabModal, type SubmitMode } from '../components/SubmitFabModal';
import { AiBadge } from '../components/AiBadge';
import { AuthorSocialLink } from '../components/AuthorSocialLink';

interface HomePageProps {
  lang: Lang;
  currentQuote: Quote;
  todayQuote: Quote;
  isTodayQuote: boolean;
  quoteKey: number;
  favorites: string[];
  streak: number;
  onShuffle: () => void;
  onResetToday: () => void;
  onToggleFavorite: (id: string) => void;
  onCopy: (quote: Quote) => void;
  onDownload: (quote: Quote) => void;
  onFocus: (quote: Quote) => void;
  onNavigate: (page: PageId, categoryKey?: string, submitMode?: SubmitMode) => void;
  onNotify: (msg: string) => void;
}

function highlight(text: string, word: string | null, locale: string): React.ReactNode {
  if (!word) return text;
  return text.split(/(\p{L}+)/u).map((part, i) =>
    part.toLocaleLowerCase(locale) === word ? <mark key={i}>{part}</mark> : part
  );
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  currentQuote,
  todayQuote,
  isTodayQuote,
  quoteKey,
  favorites,
  streak,
  onShuffle,
  onResetToday,
  onToggleFavorite,
  onCopy,
  onDownload,
  onFocus,
  onNavigate,
  onNotify,
}) => {
  const t = UI[lang].home;
  const sub = UI[lang].submit;
  const locale = UI[lang].locale;
  const quotes = useMemo(() => getQuotes(lang), [lang]);
  const categories = useMemo(() => getCategories(lang), [lang]);
  const keywords = useMemo(() => getKeywords(lang), [lang]);
  const featuredPoems = useMemo(() => getPoems(lang).slice(0, 2), [lang]);

  const [revealed, setRevealed] = useState<{ quoteId: string; word: string | null } | null>(
    null
  );

  // Reset highlighted word if language changes so word matches active vocabulary
  useEffect(() => {
    setRevealed((prev) => (prev ? { quoteId: prev.quoteId, word: null } : null));
  }, [lang]);

  const revealedQuote = useMemo(() => {
    if (!revealed) return null;
    return quotes.find((q) => q.id === revealed.quoteId) || todayQuote;
  }, [quotes, revealed, todayQuote]);

  const pickWord = useCallback(
    (word: string) => {
      setRevealed((prev) => {
        const quote = getQuoteForWord(lang, word, prev?.quoteId);
        return quote ? { quoteId: quote.id, word } : prev;
      });
    },
    [lang]
  );

  const pickRandomWord = useCallback(() => {
    if (keywords.length === 0) return;
    const pool = revealed?.word
      ? keywords.filter((k) => k.word !== revealed.word)
      : keywords;
    const kw = pool[Math.floor(Math.random() * pool.length)] || keywords[0];
    pickWord(kw.word);
  }, [keywords, pickWord, revealed?.word]);

  const activeWordCount = useMemo(() => {
    if (!revealed?.word) return 0;
    return keywords.find((k) => k.word === revealed.word)?.quoteIds.length || 0;
  }, [keywords, revealed?.word]);

  const todayFormatted = useMemo(
    () =>
      new Date().toLocaleDateString(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
    [locale]
  );

  const highlighted = useMemo(
    () => quotes.filter((q) => q.featured && q.id !== currentQuote.id).slice(0, 3),
    [quotes, currentQuote.id]
  );

  const revealedFav = revealedQuote ? favorites.includes(revealedQuote.id) : false;
  const currentFav = favorites.includes(currentQuote.id);

  return (
    <div className="home">
      {/* ------------------------------------------------------------------ */}
      {/* Hero: Interactive word wall                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className={`hero ${revealedQuote ? 'has-reveal' : ''}`} aria-label={t.heroAria}>
        <WordField
          keywords={keywords}
          activeWord={revealed?.word ?? null}
          onPick={pickWord}
          ariaLabel={t.heroAria}
        />

        <div className="hero-center">
          {!revealedQuote ? (
            <div className="hero-plate fade-in" key="intro">
              <span className="eyebrow">{todayFormatted}</span>
              <h1 className="hero-title">
                {BRAND.name}
                <span className="brand-spark">*</span>
              </h1>
              <p className="hero-sub">{t.heroSub}</p>
              <div className="hero-plate-actions">
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() => setRevealed({ quoteId: todayQuote.id, word: null })}
                >
                  {t.todayBtn}
                </button>
                <button type="button" className="btn btn-line" onClick={pickRandomWord}>
                  <Shuffle size={15} /> {t.surpriseBtn}
                </button>
              </div>
            </div>
          ) : (
            <article
              className="hero-plate reveal fade-in"
              key={`${revealedQuote.id}-${revealed?.word ?? 'today'}`}
              aria-live="polite"
            >
              <div className="reveal-top">
                <span className="eyebrow">
                  {revealed?.word ? (
                    <>
                      {t.wordPrefix} <strong>“{revealed.word}”</strong>
                    </>
                  ) : (
                    t.todayLabel
                  )}
                  <span className="sep">·</span>
                  {revealedQuote.category}
                  {revealedQuote.aiGenerated && <AiBadge lang={lang} />}
                </span>
                <button
                  type="button"
                  className="icon-btn sm"
                  onClick={() => setRevealed(null)}
                  aria-label={t.backToWords}
                  title={t.backToWords}
                >
                  <X size={16} />
                </button>
              </div>

              <blockquote className="reveal-quote">
                {highlight(revealedQuote.text, revealed?.word ?? null, locale)}
              </blockquote>
              <p className="reveal-author">
                — {revealedQuote.author}
                {revealedQuote.date && (
                  <>
                    <span className="sep">·</span>
                    {formatDisplayDate(revealedQuote.date, locale)}
                  </>
                )}
                {revealedQuote.authorSocial && (
                  <>
                    <span className="sep">·</span>
                    <AuthorSocialLink social={revealedQuote.authorSocial} />
                  </>
                )}
              </p>

              {revealedQuote.reflection && (
                <p className="reveal-reflection">{revealedQuote.reflection}</p>
              )}

              <div className="reveal-actions">
                <button
                  type="button"
                  className={`chip-btn ${revealedFav ? 'is-on' : ''}`}
                  onClick={() => onToggleFavorite(revealedQuote.id)}
                >
                  <Bookmark size={14} fill={revealedFav ? 'currentColor' : 'none'} />
                  {revealedFav ? t.saved : t.save}
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => onCopy(revealedQuote)}
                >
                  <Copy size={14} /> {t.copy}
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => onDownload(revealedQuote)}
                >
                  <Download size={14} /> {t.card}
                </button>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => onFocus(revealedQuote)}
                >
                  <Maximize2 size={14} /> {t.reflection}
                </button>
                {revealed?.word && activeWordCount > 1 ? (
                  <button
                    type="button"
                    className="chip-btn"
                    onClick={() => pickWord(revealed.word!)}
                  >
                    <RotateCcw size={14} /> {t.anotherWith(revealed.word)}
                  </button>
                ) : (
                  <button type="button" className="chip-btn" onClick={pickRandomWord}>
                    <Shuffle size={14} /> {t.anotherWord}
                  </button>
                )}
              </div>
            </article>
          )}
        </div>

        <span className="hero-hint" aria-hidden="true">
          {t.hint(keywords.length, quotes.length)}
        </span>
      </section>

      <div className="page-stack">
        {/* ---------------------------------------------------------------- */}
        {/* 01 · Frase do dia                                                */}
        {/* ---------------------------------------------------------------- */}
        <section className="section today">
          <header className="section-head">
            <span className="section-index">01</span>
            <h2>{isTodayQuote ? t.s01Today : t.s01Random}</h2>
            {!isTodayQuote && (
              <button type="button" className="link-btn" onClick={onResetToday}>
                {t.backToToday}
              </button>
            )}
          </header>

          <div className="today-body fade-in" key={`${currentQuote.id}-${quoteKey}`}>
            <blockquote className="today-quote">{currentQuote.text}</blockquote>
            <div className="today-side">
              <div className="today-author-row">
                <p className="today-author">— {currentQuote.author}</p>
                {currentQuote.authorSocial && (
                  <AuthorSocialLink social={currentQuote.authorSocial} />
                )}
              </div>
              <div className="meta-row">
                <p className="meta-line">
                  {currentQuote.category}
                  {currentQuote.date && (
                    <>
                      <span className="sep">·</span>
                      {formatDisplayDate(currentQuote.date, locale)}
                    </>
                  )}
                  <span className="sep">·</span>#{String(currentQuote.index).padStart(2, '0')}
                </p>
                {currentQuote.aiGenerated && <AiBadge lang={lang} />}
              </div>
              {currentQuote.reflection && (
                <div className="today-reflection">
                  <span className="eyebrow">{t.toThink}</span>
                  <p>{currentQuote.reflection}</p>
                </div>
              )}
              <div className="today-actions">
                <button type="button" className="btn btn-solid" onClick={onShuffle}>
                  <Shuffle size={15} /> {t.anotherQuote}
                </button>
                <button
                  type="button"
                  className={`btn btn-line ${currentFav ? 'is-on' : ''}`}
                  onClick={() => onToggleFavorite(currentQuote.id)}
                >
                  <Bookmark size={15} fill={currentFav ? 'currentColor' : 'none'} />
                  {currentFav ? t.saved : t.save}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onCopy(currentQuote)}
                  title={t.copyTitle}
                  aria-label={t.copyTitle}
                >
                  <Copy size={16} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onDownload(currentQuote)}
                  title={t.downloadTitle}
                  aria-label={t.downloadTitle}
                >
                  <Download size={16} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onFocus(currentQuote)}
                  title={t.focusTitle}
                  aria-label={t.focusTitle}
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Numbers strip                                                    */}
        {/* ---------------------------------------------------------------- */}
        <section className="stats-row">
          <div className="stat">
            <strong>{quotes.length}</strong>
            <span>{t.statsQuotes}</span>
          </div>
          <div className="stat">
            <strong>{categories.length}</strong>
            <span>{t.statsThemes}</span>
          </div>
          <div className="stat">
            <strong>{streak}</strong>
            <span>{streak === 1 ? t.statsStreakOne : t.statsStreakMany}</span>
          </div>
          <div className="stat">
            <strong>{favorites.length}</strong>
            <span>{favorites.length === 1 ? t.statsSavedOne : t.statsSavedMany}</span>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 02 · Temas                                                       */}
        {/* ---------------------------------------------------------------- */}
        <section className="section">
          <header className="section-head">
            <span className="section-index">02</span>
            <h2>{t.s02Title}</h2>
            <button type="button" className="link-btn" onClick={() => onNavigate('explorar')}>
              {t.viewArchive} <ArrowRight size={14} />
            </button>
          </header>

          <ul className="theme-list">
            {categories.map((cat) => (
              <li key={cat.key}>
                <button type="button" onClick={() => onNavigate('explorar', cat.key)}>
                  <span className="theme-name">{cat.name}</span>
                  <span className="theme-desc">{cat.description}</span>
                  <span className="theme-count">{String(cat.count).padStart(2, '0')}</span>
                  <ArrowUpRight size={16} className="theme-arrow" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 03 · Destaques                                                   */}
        {/* ---------------------------------------------------------------- */}
        {highlighted.length > 0 && (
          <section className="section">
            <header className="section-head">
              <span className="section-index">03</span>
              <h2>{t.s03Title}</h2>
              <button type="button" className="link-btn" onClick={() => onNavigate('explorar')}>
                {t.exploreAll} <ArrowRight size={14} />
              </button>
            </header>
            <div className="quotes-grid">
              {highlighted.map((q, idx) => (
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
          </section>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* Poemas preview strip                                             */}
        {/* ---------------------------------------------------------------- */}
        <section className="section">
          <header className="section-head">
            <span className="section-index">04</span>
            <h2>{t.poemsTitle}</h2>
            <button type="button" className="link-btn" onClick={() => onNavigate('poemas')}>
              {t.poemsLink} <ArrowRight size={14} />
            </button>
          </header>
          <div className="poems-grid">
            {featuredPoems.map((poem) => (
              <article key={poem.id} className="poem-card poem-card-compact">
                <header className="poem-head">
                  <div className="poem-meta">
                    <span className="meta-line">
                      {poem.category}
                      <span className="sep">·</span>
                      {formatDisplayDate(poem.date, locale)}
                    </span>
                    {poem.aiGenerated && <AiBadge lang={lang} />}
                  </div>
                  <h3>{poem.title}</h3>
                </header>
                <p className="poem-stanza">{poem.stanzas[0]}</p>
                <footer className="poem-footer">
                  <div className="quote-card-byline">
                    <span className="poem-author">— {poem.author}</span>
                    {poem.authorSocial && <AuthorSocialLink social={poem.authorSocial} />}
                  </div>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => onNavigate('poemas')}
                  >
                    {t.poemsLink} <ArrowRight size={13} />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Por que Brasa? Manifesto Teaser                                  */}
        {/* ---------------------------------------------------------------- */}
        <section className="manifesto-teaser">
          <div className="manifesto-copy">
            <span className="eyebrow">{t.whyTeaserEyebrow}</span>
            <h2>{t.whyTeaserTitle}</h2>
            <p>{t.whyTeaserText}</p>
          </div>
          <button type="button" className="btn btn-line" onClick={() => onNavigate('sobre')}>
            {t.readStory} <ArrowRight size={14} />
          </button>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 05 · Canais & Curadoria                                          */}
        {/* ---------------------------------------------------------------- */}
        <section className="section">
          <header className="section-head">
            <span className="section-index">05</span>
            <h2>{t.s04Title}</h2>
          </header>

          <div className="split">
            <div className="split-item">
              <h3>{t.rssTitle}</h3>
              <p>{t.rssDesc}</p>
              <div className="inline-actions">
                <button type="button" className="btn btn-line" onClick={() => onNavigate('rss')}>
                  {t.configure} <ArrowRight size={14} />
                </button>
                <a href="/rss.xml" target="_blank" rel="noreferrer" className="link-btn">
                  {t.openXml} <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="split-item">
              <h3>{t.submitTitle}</h3>
              <p>
                {t.submitDescPrefix} <strong>{CONTACT_EMAIL}</strong> {t.submitDescSuffix}
              </p>
              <div className="inline-actions">
                <button
                  type="button"
                  className="btn btn-line"
                  onClick={() => onNavigate('enviar')}
                >
                  {t.prepareEmail} <ArrowRight size={14} />
                </button>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(sub.emailSubject)}`}
                  className="link-btn"
                >
                  {t.openEmail} <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Action Button (Home) */}
      <SubmitFabModal lang={lang} onNavigate={onNavigate} onNotify={onNotify} />
    </div>
  );
};
