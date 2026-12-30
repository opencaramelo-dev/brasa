import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Lang, PageId } from '../types/quote';
import { UI } from '../i18n/translations';
import { CONTACT_EMAIL } from '../data/quotes';

interface LegalPageProps {
  lang: Lang;
  kind: 'termos' | 'privacidade';
  onNavigate: (page: PageId) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ lang, kind, onNavigate }) => {
  const isTerms = kind === 'termos';
  const doc = isTerms ? UI[lang].terms : UI[lang].privacy;
  const otherPage: PageId = isTerms ? 'privacidade' : 'termos';
  const otherLabel = isTerms ? UI[lang].terms.seePrivacy : UI[lang].privacy.seeTerms;

  return (
    <div className="page-stack">
      <header className="page-head fade-in">
        <span className="eyebrow">{doc.eyebrow}</span>
        <h1>{doc.title}</h1>
        <p>{doc.intro}</p>
        <span className="meta-line">{doc.updated}</span>
      </header>

      <div className="legal-sections fade-in">
        {doc.sections.map((sec) => (
          <section className="legal-block" key={sec.title}>
            <h2>{sec.title}</h2>
            <p>{sec.body}</p>
          </section>
        ))}
      </div>

      <div className="legal-footer-bar fade-in">
        <a href={`mailto:${CONTACT_EMAIL}`} className="link-btn">
          {CONTACT_EMAIL}
        </a>
        <button type="button" className="btn btn-line" onClick={() => onNavigate(otherPage)}>
          {otherLabel} <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
