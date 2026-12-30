import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Lang, PageId, Quote, ThemeMode } from './types/quote';
import {
  getQuoteById,
  getQuoteOfTheDay,
  getRandomQuote,
} from './data/quotes';
import {
  getCookie,
  getStoredFavorites,
  saveStoredFavorites,
  setCookie,
  updateAndGetStreak,
} from './utils/cookies';
import { downloadQuoteCard } from './utils/shareCard';
import { BRAND } from './brand';
import { buildPath, parseRoute, saveLangPref } from './i18n/router';
import { UI } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FocusModal } from './components/FocusModal';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { PoemsPage } from './pages/PoemsPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { RssAndRemindersPage } from './pages/RssAndRemindersPage';
import { SubmitPage } from './pages/SubmitPage';
import type { SubmitMode } from './components/SubmitFabModal';
import { AboutPage } from './pages/AboutPage';
import { LegalPage } from './pages/LegalPage';

function getMigratedCookie(key: string, legacyKey: string): string {
  return getCookie(key) || getCookie(legacyKey);
}

export const App: React.FC = () => {
  const initialRoute = useMemo(() => parseRoute(), []);

  const [lang, setLang] = useState<Lang>(initialRoute.lang);
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [exploreCategory, setExploreCategory] = useState<string>('ALL');
  const [submitMode, setSubmitMode] = useState<SubmitMode>('known');

  const todayQuote = useMemo(() => getQuoteOfTheDay(lang), [lang]);
  const [currentQuoteId, setCurrentQuoteId] = useState<string>(todayQuote.id);
  const [quoteKey, setQuoteKey] = useState(0);
  const [focusQuoteId, setFocusQuoteId] = useState<string | null>(initialRoute.quoteId || null);

  const currentQuote = useMemo(
    () => getQuoteById(lang, currentQuoteId) || todayQuote,
    [lang, currentQuoteId, todayQuote]
  );

  const focusQuote = useMemo(
    () => (focusQuoteId ? getQuoteById(lang, focusQuoteId) || null : null),
    [lang, focusQuoteId]
  );

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = getMigratedCookie('brasa_theme', 'dailyspark_theme');
    if (saved === 'dark' || saved === 'win98' || saved === 'linux' || saved === 'light') {
      return saved;
    }
    return 'light';
  });
  const [favorites, setFavorites] = useState<string[]>(() => getStoredFavorites());
  const [{ streak, totalVisits }] = useState(() => updateAndGetStreak());

  // Browser notification state saved in cookies
  const [notifyEnabled, setNotifyEnabled] = useState(
    () => getMigratedCookie('brasa_notify_enabled', 'dailyspark_notify_enabled') === '1'
  );
  const [notifyTime, setNotifyTime] = useState(
    () => getMigratedCookie('brasa_notify_time', 'dailyspark_notify_time') || '08:00'
  );
  const [notifyStatus, setNotifyStatus] = useState('');

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const t = UI[lang];

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  // Normalize initial URL cleanly (e.g. `/` -> `/pt-br`, `/use` -> `/en-us`)
  useEffect(() => {
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (currentFull !== initialRoute.canonicalPath || window.location.hash) {
      window.history.replaceState(null, '', initialRoute.canonicalPath);
    }
  }, [initialRoute]);

  // Sync <html lang> & <title>
  useEffect(() => {
    document.documentElement.setAttribute('lang', t.htmlLang);
    document.title = t.docTitle;
  }, [t]);

  // Apply theme attribute to root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setCookie('brasa_theme', theme);
  }, [theme]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRoute();
      setLang(parsed.lang);
      setCurrentPage(parsed.page);
      if (parsed.quoteId) setFocusQuoteId(parsed.quoteId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Periodic local notification check
  useEffect(() => {
    if (!notifyEnabled) return;
    const check = () => {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const hhmm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      const lastSent = getMigratedCookie('brasa_last_notified', 'dailyspark_last_notified');

      if (
        hhmm >= notifyTime &&
        lastSent !== today &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        new Notification(`${UI[lang].rss.previewTitle} — ${BRAND.name}`, {
          body: `“${todayQuote.text}” — ${todayQuote.author}`,
        });
        setCookie('brasa_last_notified', today);
      }
    };
    check();
    const id = window.setInterval(check, 25_000);
    return () => window.clearInterval(id);
  }, [notifyEnabled, notifyTime, todayQuote, lang]);

  const handleNavigate = useCallback(
    (page: PageId, categoryKey?: string, nextSubmitMode?: SubmitMode) => {
      if (categoryKey) {
        setExploreCategory(categoryKey);
      } else if (page === 'explorar') {
        setExploreCategory('ALL');
      }
      if (nextSubmitMode) {
        setSubmitMode(nextSubmitMode);
      }
      setCurrentPage(page);
      const nextPath = buildPath(lang, page);
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang]
  );

  const handleChangeLang = useCallback(
    (nextLang: Lang) => {
      if (nextLang === lang) return;
      saveLangPref(nextLang);
      setLang(nextLang);
      setNotifyStatus('');
      const nextPath = buildPath(nextLang, currentPage, focusQuoteId || undefined);
      window.history.pushState(null, '', nextPath);
    },
    [lang, currentPage, focusQuoteId]
  );

  const handleShuffle = useCallback(() => {
    setCurrentQuoteId((prev) => getRandomQuote(lang, prev).id);
    setQuoteKey((k) => k + 1);
  }, [lang]);

  const handleResetToday = useCallback(() => {
    setCurrentQuoteId(todayQuote.id);
    setQuoteKey((k) => k + 1);
  }, [todayQuote.id]);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
        saveStoredFavorites(next);
        showToast(exists ? t.toasts.favRemoved : t.toasts.favAdded);
        return next;
      });
    },
    [showToast, t.toasts]
  );

  const handleClearFavorites = useCallback(() => {
    saveStoredFavorites([]);
    setFavorites([]);
    showToast(t.toasts.favCleared);
  }, [showToast, t.toasts]);

  const handleCopy = useCallback(
    async (quote: Quote) => {
      try {
        await navigator.clipboard.writeText(`“${quote.text}” — ${quote.author}`);
        showToast(t.toasts.copied);
      } catch {
        showToast(t.toasts.copyFailed);
      }
    },
    [showToast, t.toasts]
  );

  const handleDownload = useCallback(
    (quote: Quote) => {
      downloadQuoteCard(quote, theme, lang);
      showToast(t.toasts.cardDownloaded);
    },
    [showToast, theme, lang, t.toasts]
  );

  const handleSaveBrowserNotify = useCallback(async () => {
    if (!('Notification' in window)) {
      setNotifyStatus(t.toasts.notifyNotSupported);
      return;
    }
    let perm = Notification.permission;
    if (perm === 'default') {
      perm = await Notification.requestPermission();
    }
    if (perm !== 'granted') {
      setNotifyStatus(t.toasts.notifyDenied);
      return;
    }
    setCookie('brasa_notify_time', notifyTime);
    setCookie('brasa_notify_enabled', '1');
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    if (`${pad(now.getHours())}:${pad(now.getMinutes())}` > notifyTime) {
      setCookie(
        'brasa_last_notified',
        `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
      );
    }
    setNotifyEnabled(true);
    setNotifyStatus(t.toasts.notifySaved(notifyTime));
    showToast(t.toasts.notifyEnabledToast(notifyTime));
  }, [notifyTime, showToast, t.toasts]);

  const handleDisableBrowserNotify = useCallback(() => {
    setCookie('brasa_notify_enabled', '0');
    setNotifyEnabled(false);
    setNotifyStatus(t.toasts.notifyPaused);
    showToast(t.toasts.notifyPausedToast);
  }, [showToast, t.toasts]);

  const handleTestNotification = useCallback(async () => {
    if (!('Notification' in window)) {
      setNotifyStatus(t.toasts.notifyNotSupported);
      return;
    }
    if (!window.isSecureContext) {
      setNotifyStatus(t.toasts.notifyInsecure(window.location.origin));
      return;
    }
    let perm = Notification.permission;
    if (perm === 'default') perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      setNotifyStatus(t.toasts.notifyPermPrompt(perm));
      return;
    }
    try {
      const n = new Notification(`${BRAND.name} — ${t.rss.previewTitle}`, {
        body: `“${todayQuote.text}” — ${todayQuote.author}`,
        tag: `${BRAND.slug}-test-${Date.now()}`,
      });
      setNotifyStatus(t.toasts.notifySentWait);
      let shown = false;
      n.onshow = () => {
        shown = true;
        setNotifyStatus(t.toasts.notifyShown);
      };
      n.onerror = () => {
        setNotifyStatus(t.toasts.notifyError);
      };
      window.setTimeout(() => {
        if (!shown) {
          setNotifyStatus(t.toasts.notifyTimeout);
        }
      }, 3000);
      showToast(t.toasts.notifyTestToast);
    } catch (err) {
      setNotifyStatus(
        t.toasts.notifyFailed(err instanceof Error ? err.message : String(err))
      );
    }
  }, [todayQuote, showToast, t]);

  return (
    <div className="app-shell">
      <Navbar
        lang={lang}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onChangeLang={handleChangeLang}
        favoritesCount={favorites.length}
        theme={theme}
        onChangeTheme={setTheme}
      />

      <main className="main" key={`${lang}-${currentPage}`}>
        {currentPage === 'inicio' && (
          <HomePage
            lang={lang}
            currentQuote={currentQuote}
            todayQuote={todayQuote}
            isTodayQuote={currentQuote.id === todayQuote.id}
            quoteKey={quoteKey}
            favorites={favorites}
            streak={streak}
            onShuffle={handleShuffle}
            onResetToday={handleResetToday}
            onToggleFavorite={handleToggleFavorite}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onFocus={(q) => setFocusQuoteId(q.id)}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        )}

        {currentPage === 'explorar' && (
          <ExplorePage
            lang={lang}
            initialCategory={exploreCategory}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onFocus={(q) => setFocusQuoteId(q.id)}
          />
        )}

        {currentPage === 'poemas' && (
          <PoemsPage lang={lang} onNavigate={handleNavigate} onNotify={showToast} />
        )}

        {currentPage === 'favoritos' && (
          <FavoritesPage
            lang={lang}
            favorites={favorites}
            streak={streak}
            totalVisits={totalVisits}
            onToggleFavorite={handleToggleFavorite}
            onClearFavorites={handleClearFavorites}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onFocus={(q) => setFocusQuoteId(q.id)}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        )}

        {currentPage === 'rss' && (
          <RssAndRemindersPage
            lang={lang}
            todayQuote={todayQuote}
            notifyEnabled={notifyEnabled}
            notifyTime={notifyTime}
            notifyStatus={notifyStatus}
            onChangeNotifyTime={setNotifyTime}
            onSaveBrowserNotify={handleSaveBrowserNotify}
            onDisableBrowserNotify={handleDisableBrowserNotify}
            onTestNotification={handleTestNotification}
            onNotify={showToast}
          />
        )}

        {currentPage === 'enviar' && (
          <SubmitPage lang={lang} initialMode={submitMode} onNotify={showToast} />
        )}

        {currentPage === 'sobre' && <AboutPage lang={lang} onNavigate={handleNavigate} />}

        {currentPage === 'termos' && (
          <LegalPage lang={lang} kind="termos" onNavigate={handleNavigate} />
        )}

        {currentPage === 'privacidade' && (
          <LegalPage lang={lang} kind="privacidade" onNavigate={handleNavigate} />
        )}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />

      <FocusModal
        lang={lang}
        quote={focusQuote}
        isFavorite={focusQuote ? favorites.includes(focusQuote.id) : false}
        onClose={() => setFocusQuoteId(null)}
        onShuffle={() => setFocusQuoteId((prev) => getRandomQuote(lang, prev || undefined).id)}
        onCopy={handleCopy}
        onDownload={handleDownload}
        onToggleFavorite={handleToggleFavorite}
      />

      <Toast message={toastMsg} />
    </div>
  );
};
