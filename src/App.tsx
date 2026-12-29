import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PageId, Quote, ThemeMode } from './types/quote';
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
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FocusModal } from './components/FocusModal';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { FavoritesPage } from './pages/FavoritesPage';
import { RssAndRemindersPage } from './pages/RssAndRemindersPage';
import { SubmitPage } from './pages/SubmitPage';
import { AboutPage } from './pages/AboutPage';

const VALID_PAGES: PageId[] = [
  'inicio',
  'explorar',
  'favoritos',
  'rss',
  'enviar',
  'sobre',
];

function parseHashRoute(): { page: PageId; quoteId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  const page = VALID_PAGES.includes(pathPart as PageId)
    ? (pathPart as PageId)
    : 'inicio';
  const params = new URLSearchParams(queryPart || '');
  const quoteId = params.get('q') || undefined;
  return { page, quoteId };
}

export const App: React.FC = () => {
  const todayQuote = useMemo(() => getQuoteOfTheDay(), []);

  const [currentPage, setCurrentPage] = useState<PageId>(() => parseHashRoute().page);
  const [exploreCategory, setExploreCategory] = useState<string>('Todas');
  const [currentQuote, setCurrentQuote] = useState<Quote>(todayQuote);
  const [quoteKey, setQuoteKey] = useState(0);
  const [focusQuote, setFocusQuote] = useState<Quote | null>(() => {
    const { quoteId } = parseHashRoute();
    return quoteId ? getQuoteById(quoteId) || null : null;
  });

  const [theme, setTheme] = useState<ThemeMode>(() =>
    getCookie('dailyspark_theme') === 'light' ? 'light' : 'dark'
  );
  const [favorites, setFavorites] = useState<string[]>(() => getStoredFavorites());
  const [{ streak, totalVisits }] = useState(() => updateAndGetStreak());

  // Browser notification state saved in cookies
  const [notifyEnabled, setNotifyEnabled] = useState(
    () => getCookie('dailyspark_notify_enabled') === '1'
  );
  const [notifyTime, setNotifyTime] = useState(
    () => getCookie('dailyspark_notify_time') || '08:00'
  );
  const [notifyStatus, setNotifyStatus] = useState('');

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  // Apply theme attribute to root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setCookie('dailyspark_theme', theme);
  }, [theme]);

  // Listen for browser hash changes
  useEffect(() => {
    const onHashChange = () => {
      const { page, quoteId } = parseHashRoute();
      setCurrentPage(page);
      if (quoteId) {
        const found = getQuoteById(quoteId);
        if (found) setFocusQuote(found);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Periodic local notification check
  useEffect(() => {
    if (!notifyEnabled) return;
    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      // Local date (toISOString would use UTC and flip the day early in UTC-3)
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
        2,
        '0'
      )}-${String(now.getDate()).padStart(2, '0')}`;
      const lastSent = getCookie('dailyspark_last_notified');

      // ">=" instead of "===": background tabs throttle timers (≥1 min),
      // so an exact-minute match can be missed. lastSent prevents repeats.
      if (
        hhmm >= notifyTime &&
        lastSent !== today &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        new Notification('✨ Frase do Dia — DailySpark', {
          body: `“${todayQuote.text}” — ${todayQuote.author}`,
        });
        setCookie('dailyspark_last_notified', today);
      }
    };
    check();
    const id = window.setInterval(check, 25_000);
    return () => window.clearInterval(id);
  }, [notifyEnabled, notifyTime, todayQuote]);

  const handleNavigate = useCallback((page: PageId, category?: string) => {
    if (category) {
      setExploreCategory(category);
    } else if (page === 'explorar') {
      setExploreCategory('Todas');
    }
    setCurrentPage(page);
    window.location.hash = page === 'inicio' ? '' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleShuffle = useCallback(() => {
    setCurrentQuote((prev) => getRandomQuote(prev.id));
    setQuoteKey((k) => k + 1);
  }, []);

  const handleResetToday = useCallback(() => {
    setCurrentQuote(todayQuote);
    setQuoteKey((k) => k + 1);
  }, [todayQuote]);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
        saveStoredFavorites(next);
        showToast(exists ? 'Removida dos favoritos.' : 'Frase salva nos favoritos!');
        return next;
      });
    },
    [showToast]
  );

  const handleClearFavorites = useCallback(() => {
    saveStoredFavorites([]);
    setFavorites([]);
    showToast('Lista de favoritos limpa.');
  }, [showToast]);

  const handleCopy = useCallback(
    async (quote: Quote) => {
      try {
        await navigator.clipboard.writeText(`“${quote.text}” — ${quote.author}`);
        showToast('Frase copiada para a área de transferência!');
      } catch {
        showToast('Não foi possível copiar automaticamente.');
      }
    },
    [showToast]
  );

  const handleDownload = useCallback(
    (quote: Quote) => {
      downloadQuoteCard(quote);
      showToast('Card PNG gerado e baixado!');
    },
    [showToast]
  );

  const handleSaveBrowserNotify = useCallback(async () => {
    if (!('Notification' in window)) {
      setNotifyStatus('Seu navegador não suporta notificações nativas.');
      return;
    }
    let perm = Notification.permission;
    if (perm === 'default') {
      perm = await Notification.requestPermission();
    }
    if (perm !== 'granted') {
      setNotifyStatus('Permissão negada. Libere as notificações nas configurações do navegador.');
      return;
    }
    setCookie('dailyspark_notify_time', notifyTime);
    setCookie('dailyspark_notify_enabled', '1');
    // If today's time already passed, start tomorrow (avoid an instant fire)
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    if (`${pad(now.getHours())}:${pad(now.getMinutes())}` > notifyTime) {
      setCookie(
        'dailyspark_last_notified',
        `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
      );
    }
    setNotifyEnabled(true);
    setNotifyStatus(`Lembrete salvo nos cookies para todos os dias às ${notifyTime}.`);
    showToast(`Notificação ativada para ${notifyTime}!`);
  }, [notifyTime, showToast]);

  const handleDisableBrowserNotify = useCallback(() => {
    setCookie('dailyspark_notify_enabled', '0');
    setNotifyEnabled(false);
    setNotifyStatus('Notificações locais pausadas.');
    showToast('Notificações pausadas.');
  }, [showToast]);

  const handleTestNotification = useCallback(async () => {
    if (!('Notification' in window)) {
      setNotifyStatus('Seu navegador não suporta notificações.');
      return;
    }
    if (!window.isSecureContext) {
      setNotifyStatus(
        `Contexto inseguro (${window.location.origin}). Acesse via http://localhost ou HTTPS.`
      );
      return;
    }
    let perm = Notification.permission;
    if (perm === 'default') perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      setNotifyStatus(
        `Permissão do site: "${perm}". Clique no ícone à esquerda da URL → Notificações → Permitir e recarregue.`
      );
      return;
    }
    try {
      const n = new Notification('✨ DailySpark — Teste de Notificação', {
        body: `“${todayQuote.text}” — ${todayQuote.author}`,
        tag: `dailyspark-test-${Date.now()}`,
      });
      setNotifyStatus('Permissão "granted" — notificação enviada ao sistema, aguardando…');
      let shown = false;
      n.onshow = () => {
        shown = true;
        setNotifyStatus(
          'O navegador confirmou a exibição (evento "show"). Se não apareceu, o macOS está ocultando: verifique Ajustes do Sistema → Notificações → [seu navegador] e o modo Foco.'
        );
      };
      n.onerror = () => {
        setNotifyStatus('O navegador retornou erro ao exibir a notificação (evento "error").');
      };
      window.setTimeout(() => {
        if (!shown) {
          setNotifyStatus(
            'Permissão "granted", mas o navegador não confirmou a exibição. Provável bloqueio no sistema operacional (Ajustes do Sistema → Notificações → [seu navegador]).'
          );
        }
      }, 3000);
      showToast('Notificação de teste disparada!');
    } catch (err) {
      setNotifyStatus(
        `Falha ao criar a notificação: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }, [todayQuote, showToast]);

  return (
    <div className="app-shell">
      <AmbientBackground />

      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        favoritesCount={favorites.length}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="main-container" key={currentPage}>
        {currentPage === 'inicio' && (
          <HomePage
            currentQuote={currentQuote}
            isTodayQuote={currentQuote.id === todayQuote.id}
            quoteKey={quoteKey}
            favorites={favorites}
            streak={streak}
            onShuffle={handleShuffle}
            onResetToday={handleResetToday}
            onToggleFavorite={handleToggleFavorite}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onFocus={setFocusQuote}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'explorar' && (
          <ExplorePage
            initialCategory={exploreCategory}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onFocus={setFocusQuote}
          />
        )}

        {currentPage === 'favoritos' && (
          <FavoritesPage
            favorites={favorites}
            streak={streak}
            totalVisits={totalVisits}
            onToggleFavorite={handleToggleFavorite}
            onClearFavorites={handleClearFavorites}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onFocus={setFocusQuote}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        )}

        {currentPage === 'rss' && (
          <RssAndRemindersPage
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

        {currentPage === 'enviar' && <SubmitPage onNotify={showToast} />}

        {currentPage === 'sobre' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <FocusModal
        quote={focusQuote}
        isFavorite={focusQuote ? favorites.includes(focusQuote.id) : false}
        onClose={() => setFocusQuote(null)}
        onShuffle={() => setFocusQuote((prev) => getRandomQuote(prev?.id))}
        onCopy={handleCopy}
        onDownload={handleDownload}
        onToggleFavorite={handleToggleFavorite}
      />

      <Toast message={toastMsg} />
    </div>
  );
};
