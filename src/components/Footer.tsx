import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Lang, PageId } from '../types/quote';
import { CONTACT_EMAIL, getQuotes } from '../data/quotes';
import { BRAND } from '../brand';
import { UI } from '../i18n/translations';

interface FooterProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = UI[lang];
  const quotesCount = getQuotes(lang).length;
  const orgHref = lang === 'en-us' ? `${BRAND.orgUrl}/en-us` : `${BRAND.orgUrl}/pt-br`;

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand">
            {BRAND.name}
            <span className="brand-spark">*</span>
          </span>
          <p>
            {BRAND.tagline[lang]}.
            <br />
            {t.footer.statsLine(quotesCount)}
          </p>

          <a
            href={orgHref}
            target="_blank"
            rel="noreferrer"
            className="footer-ecosystem"
          >
            <img
              src="/opencaramelo-logo.png"
              alt={BRAND.org}
              className="footer-caramelo-img"
            />
            <div className="footer-ecosystem-text">
              <span className="eyebrow">{t.footer.ecosystemLabel}</span>
              <strong>
                {BRAND.org} <ArrowUpRight size={13} />
              </strong>
              <small>{t.footer.ecosystemDesc}</small>
            </div>
          </a>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h4>{t.footer.navHeading}</h4>
            <button type="button" onClick={() => onNavigate('inicio')}>
              {t.nav.inicio}
            </button>
            <button type="button" onClick={() => onNavigate('explorar')}>
              {t.nav.explorar}
            </button>
            <button type="button" onClick={() => onNavigate('poemas')}>
              {t.nav.poemas}
            </button>
            <button type="button" onClick={() => onNavigate('favoritos')}>
              {t.nav.favoritos}
            </button>
            <button type="button" onClick={() => onNavigate('sobre')}>
              {t.nav.sobre}
            </button>
          </div>

          <div className="footer-col">
            <h4>{t.footer.channelsHeading}</h4>
            <button type="button" onClick={() => onNavigate('rss')}>
              {t.footer.rssLink}
            </button>
            <a href="/rss.xml" target="_blank" rel="noreferrer">
              /rss.xml
            </a>
            <button type="button" onClick={() => onNavigate('enviar')}>
              {t.footer.submitLink}
            </button>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                t.submit.emailSubject
              )}`}
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="footer-col">
            <h4>{t.footer.legalHeading}</h4>
            <button type="button" onClick={() => onNavigate('termos')}>
              {t.footer.termsLink}
            </button>
            <button type="button" onClick={() => onNavigate('privacidade')}>
              {t.footer.privacyLink}
            </button>
            <a href={orgHref} target="_blank" rel="noreferrer">
              opencaramelo.com
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {BRAND.name} · brasa.opencaramelo.com · {BRAND.org}
        </span>
        <span>{t.footer.madeIn}</span>
      </div>
    </footer>
  );
};
