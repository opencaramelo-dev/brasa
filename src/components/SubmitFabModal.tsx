import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Feather, X } from 'lucide-react';
import type { Lang, PageId } from '../types/quote';
import { CONTACT_EMAIL } from '../data/quotes';
import { UI } from '../i18n/translations';

export type SubmitMode = 'known' | 'own' | 'poem' | 'improvement';

interface SubmitFabModalProps {
  lang: Lang;
  onNavigate: (page: PageId, categoryKey?: string, submitMode?: SubmitMode) => void;
  onNotify: (msg: string) => void;
}

const SOCIAL_NETWORKS = [
  'Instagram',
  'X (Twitter)',
  'Threads',
  'Bluesky',
  'LinkedIn',
  'GitHub',
  'TikTok',
  'YouTube',
] as const;

function formatHandle(raw: string): string {
  const clean = raw.trim();
  if (!clean) return '';
  return clean.startsWith('@') || clean.startsWith('http') ? clean : `@${clean}`;
}

export const SubmitFabModal: React.FC<SubmitFabModalProps> = ({
  lang,
  onNavigate,
  onNotify,
}) => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<SubmitMode>('known');
  const [anonymous, setAnonymous] = useState(false);
  const [socialNetwork, setSocialNetwork] = useState('');
  const [socialHandle, setSocialHandle] = useState('');
  const [copied, setCopied] = useState(false);
  const t = UI[lang].fab;
  const sub = UI[lang].submit;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const socialCredit = useMemo(() => {
    if (anonymous) return '';
    const handle = formatHandle(socialHandle);
    const netLabel = socialNetwork === 'other' ? sub.socialOther : socialNetwork;
    if (netLabel && handle) return `${handle} (${netLabel})`;
    return handle || netLabel;
  }, [anonymous, socialNetwork, socialHandle, sub.socialOther]);

  const mailtoHref = useMemo(() => {
    const socialLine = !anonymous
      ? `- **Rede social:** ${socialCredit || '[ Instagram / X / LinkedIn ... ] (@arroba)'}`
      : '';

    if (mode === 'improvement') {
      const body = [
        sub.emailGreeting,
        '',
        sub.emailImpIntro,
        '',
        `- ${sub.impTopicLabel}: [ ... ]`,
        `- ${sub.impDescLabel}: [ ... ]`,
        `- ${sub.authorLabel}: ${anonymous ? sub.anonymousAuthor : '[ ... ]'}`,
        socialLine,
        '',
        sub.emailThanks,
      ]
        .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
        .join('\n');
      return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        sub.emailImpSubject
      )}&body=${encodeURIComponent(body)}`;
    }

    if (mode === 'poem') {
      const body = [
        sub.emailGreeting,
        '',
        sub.emailPoemIntro,
        '',
        `# [ ${sub.poemTitleLabel} ]`,
        `- **Autor:** ${anonymous ? sub.anonymousAuthor : '[ ... ]'}`,
        socialLine,
        `- **Data:** [ YYYY-MM-DD ]`,
        `- **Tradução:** ${sub.transAuthorize}`,
        '',
        '[ ... ]',
        '',
        anonymous ? sub.emailAnonNote : sub.emailSignedNote,
        '',
        sub.emailThanks,
      ]
        .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
        .join('\n');
      return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        sub.emailPoemSubject
      )}&body=${encodeURIComponent(body)}`;
    }

    if (mode === 'known') {
      const body = [
        sub.emailGreeting,
        '',
        sub.emailKnownIntro,
        '',
        '## [ ... ]',
        `- **Autor:** [ ${sub.knownAuthorLabel} ]`,
        `- **Fonte:** [ ${sub.sourceLabel} ]`,
        `- **Data:** [ YYYY-MM-DD ]`,
        `- **Categoria:** Disciplina`,
        `- **Tradução:** ${sub.transAuthorize}`,
        anonymous
          ? `- **${sub.suggestedByPrefix}:** ${sub.anonymousAuthor}`
          : `- **${sub.suggestedByPrefix}:** [ ... ]`,
        socialLine,
        '',
        sub.emailThanks,
      ]
        .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
        .join('\n');
      return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        sub.emailKnownSubject
      )}&body=${encodeURIComponent(body)}`;
    }

    const body = [
      sub.emailGreeting,
      '',
      sub.emailIntro,
      '',
      '## [ ... ]',
      `- **Autor:** ${anonymous ? sub.anonymousAuthor : '[ ... ]'}`,
      socialLine,
      `- **Data:** [ YYYY-MM-DD ]`,
      `- **Categoria:** Disciplina`,
      `- **Tradução:** ${sub.transAuthorize}`,
      '',
      anonymous ? sub.emailAnonNote : sub.emailSignedNote,
      '',
      sub.emailThanks,
    ]
      .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
      .join('\n');
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      sub.emailSubject
    )}&body=${encodeURIComponent(body)}`;
  }, [mode, anonymous, socialCredit, sub]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      onNotify(sub.copiedEmailToast(CONTACT_EMAIL));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(UI[lang].toasts.copyFailed);
    }
  };

  return (
    <>
      <button
        type="button"
        className="fab-btn"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Feather size={15} />
        <span>{t.label}</span>
      </button>

      {open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fab-modal-title"
          onClick={() => setOpen(false)}
        >
          <div className="modal-card fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <span className="eyebrow">{t.eyebrow}</span>
              <button
                type="button"
                className="icon-btn sm"
                onClick={() => setOpen(false)}
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>

            <h2 id="fab-modal-title" className="modal-title">
              {t.title}
            </h2>
            <p className="modal-lead">{t.intro}</p>

            <div className="modal-rules">
              <div className="modal-rule">
                <strong>{t.anonTitle}</strong>
                <p>{t.anonText}</p>
              </div>
              <div className="modal-rule">
                <strong>{t.authorTitle}</strong>
                <p>{t.authorText}</p>
              </div>
            </div>

            <div className="modal-mode">
              <span className="eyebrow">{t.chooseMode}</span>
              <div className="segmented cols-4">
                <button
                  type="button"
                  className={mode === 'known' ? 'is-active' : ''}
                  onClick={() => setMode('known')}
                >
                  {t.modeKnown}
                </button>
                <button
                  type="button"
                  className={mode === 'own' ? 'is-active' : ''}
                  onClick={() => setMode('own')}
                >
                  {t.modeOwn}
                </button>
                <button
                  type="button"
                  className={mode === 'poem' ? 'is-active' : ''}
                  onClick={() => setMode('poem')}
                >
                  {t.modePoem}
                </button>
                <button
                  type="button"
                  className={mode === 'improvement' ? 'is-active' : ''}
                  onClick={() => setMode('improvement')}
                >
                  {t.modeImprovement}
                </button>
              </div>

              <label className="checkbox-field compact">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                />
                <span>{t.anonCheck}</span>
              </label>

              {!anonymous && (
                <div className="form-row">
                  <label className="field">
                    <span>{sub.socialNetworkLabel}</span>
                    <select
                      value={socialNetwork}
                      onChange={(e) => setSocialNetwork(e.target.value)}
                    >
                      <option value="">{sub.socialNone}</option>
                      {SOCIAL_NETWORKS.map((net) => (
                        <option key={net} value={net}>
                          {net}
                        </option>
                      ))}
                      <option value="other">{sub.socialOther}</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>{sub.socialHandleLabel}</span>
                    <input
                      type="text"
                      maxLength={60}
                      placeholder={sub.socialHandlePlaceholder}
                      value={socialHandle}
                      onChange={(e) => setSocialHandle(e.target.value)}
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="modal-email-row">
              <code>{CONTACT_EMAIL}</code>
              <button type="button" className="chip-btn" onClick={handleCopyEmail}>
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? t.copied : t.copyEmail}
              </button>
            </div>

            <div className="modal-actions">
              <a href={mailtoHref} className="btn btn-solid">
                {t.sendEmail} <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn btn-line"
                onClick={() => {
                  setOpen(false);
                  onNavigate('enviar', undefined, mode);
                }}
              >
                {t.goForm} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
