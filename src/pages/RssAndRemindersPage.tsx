import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { Lang, Quote } from '../types/quote';
import { getQuotes } from '../data/quotes';
import { BRAND } from '../brand';
import { UI } from '../i18n/translations';
import { AiBadge } from '../components/AiBadge';

interface RssAndRemindersPageProps {
  lang: Lang;
  todayQuote: Quote;
  notifyEnabled: boolean;
  notifyTime: string;
  notifyStatus: string;
  onChangeNotifyTime: (time: string) => void;
  onSaveBrowserNotify: () => void;
  onDisableBrowserNotify: () => void;
  onTestNotification: () => void;
  onNotify: (msg: string) => void;
}

export const RssAndRemindersPage: React.FC<RssAndRemindersPageProps> = ({
  lang,
  todayQuote,
  notifyEnabled,
  notifyTime,
  notifyStatus,
  onChangeNotifyTime,
  onSaveBrowserNotify,
  onDisableBrowserNotify,
  onTestNotification,
  onNotify,
}) => {
  const t = UI[lang].rss;
  const [copiedUrl, setCopiedUrl] = useState(false);

  const rssUrl = useMemo(() => {
    if (typeof window === 'undefined') return `${BRAND.siteUrl}/rss.xml`;
    return `${window.location.origin}/rss.xml`;
  }, []);

  const latestFeedItems = useMemo(
    () => [...getQuotes(lang)].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [lang]
  );

  const handleCopyRssUrl = async () => {
    try {
      await navigator.clipboard.writeText(rssUrl);
      setCopiedUrl(true);
      onNotify(t.urlCopied);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      onNotify(t.copyError);
    }
  };

  return (
    <div className="page-stack">
      <header className="page-head fade-in">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p>
          {t.subtitlePrefix && `${t.subtitlePrefix} `}
          <strong>{BRAND.name}</strong> {t.subtitleMid} <strong>RSS 2.0</strong> {t.subtitleSuffix}
        </p>
      </header>

      <section className="two-col fade-in">
        {/* RSS Panel */}
        <div className="panel">
          <div className="panel-head">
            <span className="eyebrow">{t.rssEyebrow}</span>
            <h2>{t.rssTitle}</h2>
            <p>{t.rssDesc}</p>
          </div>

          <div className="url-box">
            <code>{rssUrl}</code>
            <div className="inline-actions">
              <button type="button" className="btn btn-solid btn-sm" onClick={handleCopyRssUrl}>
                {copiedUrl ? <Check size={14} /> : <Copy size={14} />}
                {copiedUrl ? t.copied : t.copyUrl}
              </button>
              <a href="/rss.xml" target="_blank" rel="noreferrer" className="btn btn-line btn-sm">
                {t.openXml} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <ul className="plain-list">
            {t.readers.map((r) => (
              <li key={r.name}>
                <strong>{r.name}</strong>
                <p>{r.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Browser Notifications Panel */}
        <div className="panel">
          <div className="panel-head">
            <span className="eyebrow">{t.notifyEyebrow}</span>
            <h2>{t.notifyTitle}</h2>
            <p>{t.notifyDesc}</p>
          </div>

          <div className="status-row">
            <span className={`dot ${notifyEnabled ? 'is-on' : ''}`} />
            <span>{notifyEnabled ? t.activeAt(notifyTime) : t.inactive}</span>
          </div>

          <label className="field">
            <span>{t.dailyTime}</span>
            <input
              type="time"
              value={notifyTime}
              onChange={(e) => onChangeNotifyTime(e.target.value)}
            />
          </label>

          <div className="inline-actions">
            <button type="button" className="btn btn-solid" onClick={onSaveBrowserNotify}>
              {notifyEnabled ? t.updateTime : t.enable}
            </button>
            <button type="button" className="btn btn-line" onClick={onTestNotification}>
              {t.testNow}
            </button>
            {notifyEnabled && (
              <button type="button" className="btn btn-ghost" onClick={onDisableBrowserNotify}>
                {t.pause}
              </button>
            )}
          </div>

          {notifyStatus && <p className="feedback">{notifyStatus}</p>}

          <div className="preview-box">
            <span className="eyebrow">{t.previewEyebrow}</span>
            <strong>
              {t.previewTitle} — {BRAND.name}
            </strong>
            <p>
              “{todayQuote.text}” — {todayQuote.author}
            </p>
          </div>
        </div>
      </section>

      {/* Latest RSS items */}
      <section className="section fade-in">
        <header className="section-head">
          <span className="section-index">XML</span>
          <h2>{t.latestTitle}</h2>
          <a href="/rss.xml" target="_blank" rel="noreferrer" className="link-btn">
            {t.openFull} <ArrowUpRight size={14} />
          </a>
        </header>

        <ul className="feed-list">
          {latestFeedItems.map((item) => (
            <li key={item.id}>
              <div className="feed-meta">
                <span>{item.category}</span>
                <span>{item.date}</span>
                {item.aiGenerated && <AiBadge lang={lang} />}
              </div>
              <p className="feed-quote">“{item.text}”</p>
              <span className="feed-author">— {item.author}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
