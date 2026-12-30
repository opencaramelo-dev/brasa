import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Lang, PageId } from '../types/quote';
import { CONTACT_EMAIL, getCategories, getQuotes } from '../data/quotes';
import { BRAND } from '../brand';
import { UI } from '../i18n/translations';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  const t = UI[lang].about;
  const legal = UI[lang].footer;
  const quotesCount = getQuotes(lang).length;
  const categoriesCount = getCategories(lang).length;
  const orgHref = lang === 'en-us' ? `${BRAND.orgUrl}/en-us` : `${BRAND.orgUrl}/pt-br`;

  return (
    <div className="page-stack">
      <header className="page-head fade-in">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p>{t.lead}</p>
      </header>

      {/* Why Brasa — The story & spark philosophy */}
      <section className="section fade-in">
        <header className="section-head">
          <span className="section-index">{t.whyIndex}</span>
          <h2>{t.whyTitle}</h2>
        </header>

        <div className="story-grid">
          <div className="story-mark" aria-hidden="true">
            <span className="story-word">
              {BRAND.name}
              <span className="brand-spark">*</span>
            </span>
            <span className="meta-line">{BRAND.tagline[lang]}</span>
          </div>

          <div className="story-body">
            {t.whyParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="pillars fade-in">
        {t.pillars.map((p) => (
          <article className="pillar" key={p.num}>
            <span className="section-index">{p.num}</span>
            <h3>{p.title}</h3>
            <p>{typeof p.desc === 'function' ? p.desc(quotesCount, categoriesCount) : p.desc}</p>
          </article>
        ))}
      </section>

      <section className="two-col fade-in">
        <div className="panel panel-between">
          <div className="panel-head">
            <span className="eyebrow">{t.curationEyebrow}</span>
            <h3>{t.curationTitle}</h3>
          </div>
          <div className="story-body">
            {t.curationParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="panel panel-between">
          <div className="panel-head">
            <span className="eyebrow">{t.contactEyebrow}</span>
            <div className="about-org-head">
              <img src="/opencaramelo-logo.png" alt={BRAND.org} className="about-caramelo-img" />
              <h3>{t.contactTitle}</h3>
            </div>
            <p>{t.contactDesc}</p>
          </div>

          <div className="stack-col">
            <div className="inline-actions">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  `Contato — ${BRAND.name}`
                )}`}
                className="btn btn-solid"
              >
                {CONTACT_EMAIL} <ArrowUpRight size={15} />
              </a>
              <button type="button" className="btn btn-line" onClick={() => onNavigate('enviar')}>
                {t.sendQuoteBtn} <ArrowRight size={14} />
              </button>
            </div>

            <div className="inline-actions">
              <a href={orgHref} target="_blank" rel="noreferrer" className="link-btn">
                {t.visitOpenCaramelo} <ArrowUpRight size={14} />
              </a>
              <span className="sep">·</span>
              <button type="button" className="link-btn" onClick={() => onNavigate('termos')}>
                {legal.termsLink}
              </button>
              <span className="sep">·</span>
              <button type="button" className="link-btn" onClick={() => onNavigate('privacidade')}>
                {legal.privacyLink}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
