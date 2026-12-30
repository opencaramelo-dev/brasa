import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  Home,
  Info,
  Mail,
  Monitor,
  Moon,
  Rss,
  Sun,
  Terminal,
} from 'lucide-react';
import type { Lang, PageId, ThemeMode } from '../types/quote';
import { BRAND } from '../brand';
import { UI } from '../i18n/translations';

interface NavbarProps {
  lang: Lang;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onChangeLang: (lang: Lang) => void;
  favoritesCount: number;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
}

const LANG_OPTIONS: { id: Lang; label: string; title: string }[] = [
  { id: 'pt-br', label: 'PT', title: 'Português (Brasil)' },
  { id: 'en-us', label: 'EN', title: 'English (US)' },
  { id: 'es', label: 'ES', title: 'Español' },
];

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currentPage,
  onNavigate,
  onChangeLang,
  favoritesCount,
  theme,
  onChangeTheme,
}) => {
  const t = UI[lang].nav;
  const orgHref = lang === 'en-us' ? `${BRAND.orgUrl}/en-us` : `${BRAND.orgUrl}/pt-br`;
  const [themeOpen, setThemeOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!themeOpen) return;
    const onPointer = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [themeOpen]);

  const themeOptions: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: t.themeLight, icon: <Sun size={14} /> },
    { id: 'dark', label: t.themeDark, icon: <Moon size={14} /> },
    { id: 'win98', label: t.themeWin98, icon: <Monitor size={14} /> },
    { id: 'linux', label: t.themeLinux, icon: <Terminal size={14} /> },
  ];

  const activeTheme = themeOptions.find((o) => o.id === theme) || themeOptions[0];

  const navItems: { id: PageId; label: string; icon: React.ReactNode }[] = [
    { id: 'inicio', label: t.inicio, icon: <Home size={18} /> },
    { id: 'explorar', label: t.explorar, icon: <Compass size={18} /> },
    { id: 'poemas', label: t.poemas, icon: <BookOpen size={18} /> },
    { id: 'favoritos', label: t.favoritos, icon: <Bookmark size={18} /> },
    { id: 'rss', label: t.rss, icon: <Rss size={18} /> },
    { id: 'enviar', label: t.enviar, icon: <Mail size={18} /> },
    { id: 'sobre', label: t.sobre, icon: <Info size={18} /> },
  ];

  return (
    <>
      <header className="navbar">
        <div className="nav-brand-group">
          <button
            type="button"
            className="brand"
            onClick={() => onNavigate('inicio')}
            aria-label={t.homeAria}
          >
            {BRAND.name}
            <span className="brand-spark">*</span>
          </button>

          <span className="nav-brand-sep" aria-hidden="true">
            /
          </span>

          <a
            href={orgHref}
            target="_blank"
            rel="noreferrer"
            className="caramelo-mark"
            title={t.opencarameloTitle}
            aria-label={t.opencarameloTitle}
          >
            <img src="/opencaramelo-logo.png" alt={BRAND.org} />
          </a>
        </div>

        <nav className="nav-links" aria-label={t.mainAria}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${currentPage === item.id ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={currentPage === item.id ? 'page' : undefined}
            >
              {item.label}
              {item.id === 'favoritos' && favoritesCount > 0 && (
                <sup className="nav-count">{favoritesCount}</sup>
              )}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <div className="lang-switch" role="group" aria-label={t.langAria}>
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`lang-btn ${lang === opt.id ? 'is-active' : ''}`}
                onClick={() => onChangeLang(opt.id)}
                title={opt.title}
                aria-pressed={lang === opt.id}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="theme-menu" ref={menuRef}>
            <button
              type="button"
              className={`theme-trigger ${themeOpen ? 'is-open' : ''}`}
              onClick={() => setThemeOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={themeOpen}
              aria-label={t.toggleTheme}
              title={t.toggleTheme}
            >
              {activeTheme.icon}
              <span className="theme-trigger-label">{activeTheme.label}</span>
              <ChevronDown size={13} className={themeOpen ? 'rotated' : ''} />
            </button>

            {themeOpen && (
              <div className="theme-dropdown fade-in" role="menu" aria-label={t.themeMenuLabel}>
                <span className="theme-dropdown-head">{t.themeMenuLabel}</span>
                {themeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === opt.id}
                    className={`theme-option ${theme === opt.id ? 'is-active' : ''}`}
                    onClick={() => {
                      onChangeTheme(opt.id);
                      setThemeOpen(false);
                    }}
                  >
                    <span className="theme-option-left">
                      {opt.icon}
                      <span>{opt.label}</span>
                    </span>
                    {theme === opt.id && <Check size={13} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <nav className="mobile-nav" aria-label={t.mobileAria}>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-nav-item ${currentPage === item.id ? 'is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
            aria-current={currentPage === item.id ? 'page' : undefined}
          >
            <span className="mobile-nav-icon">
              {item.icon}
              {item.id === 'favoritos' && favoritesCount > 0 && (
                <span className="mobile-dot">{favoritesCount}</span>
              )}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};
