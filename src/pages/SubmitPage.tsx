import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { Lang } from '../types/quote';
import type { SubmitMode } from '../components/SubmitFabModal';
import { CONTACT_EMAIL, getCategories } from '../data/quotes';
import { formatDisplayDate } from '../utils/dates';
import { UI } from '../i18n/translations';

interface SubmitPageProps {
  lang: Lang;
  initialMode?: SubmitMode;
  onNotify: (msg: string) => void;
}

type TranslationPref = 'authorize' | 'custom' | 'original';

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

export const SubmitPage: React.FC<SubmitPageProps> = ({
  lang,
  initialMode = 'known',
  onNotify,
}) => {
  const t = UI[lang].submit;
  const locale = UI[lang].locale;
  const categories = useMemo(() => getCategories(lang), [lang]);

  const [mode, setMode] = useState<SubmitMode>(initialMode);
  const [quoteText, setQuoteText] = useState('');
  const [poemTitle, setPoemTitle] = useState('');
  const [poemBody, setPoemBody] = useState('');
  const [knownAuthor, setKnownAuthor] = useState('');
  const [sourceWork, setSourceWork] = useState('');
  const [ownAuthor, setOwnAuthor] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [socialNetwork, setSocialNetwork] = useState('');
  const [socialHandle, setSocialHandle] = useState('');
  const [customDate, setCustomDate] = useState('');
  const [categoryKey, setCategoryKey] = useState(categories[0]?.key || 'Disciplina');
  const [reflection, setReflection] = useState('');

  const [transPref, setTransPref] = useState<TranslationPref>('authorize');
  const [transEn, setTransEn] = useState('');
  const [transEs, setTransEs] = useState('');

  const [impTopicIdx, setImpTopicIdx] = useState(0);
  const [impDesc, setImpDesc] = useState('');

  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const selectedCategoryLabel =
    categories.find((c) => c.key === categoryKey)?.name || categoryKey;
  const impTopic = t.impTopics[impTopicIdx] || t.impTopics[0];
  const formattedDate = customDate ? formatDisplayDate(customDate, locale) : '';

  const formattedHandle = !anonymous ? formatHandle(socialHandle) : '';
  const socialCredit = useMemo(() => {
    if (anonymous || (!socialNetwork && !formattedHandle)) return '';
    const netLabel = socialNetwork === 'other' ? t.socialOther : socialNetwork;
    if (netLabel && formattedHandle) return `${formattedHandle} (${netLabel})`;
    return formattedHandle || netLabel;
  }, [anonymous, socialNetwork, formattedHandle, t.socialOther]);

  const previewText = quoteText.trim() || t.previewDefaultText;
  const previewAuthor =
    mode === 'known'
      ? knownAuthor.trim() || t.previewDefaultKnownAuthor
      : anonymous
      ? t.anonymousAuthor
      : ownAuthor.trim() || t.previewDefaultAuthor;

  const emailSubject =
    mode === 'improvement'
      ? t.emailImpSubject
      : mode === 'poem'
      ? t.emailPoemSubject
      : mode === 'known'
      ? t.emailKnownSubject
      : t.emailSubject;

  const translationSummaryLines = useMemo(() => {
    if (transPref === 'authorize') {
      return [`- **Tradução:** ${t.transAuthorize}`];
    }
    if (transPref === 'original') {
      return [`- **Tradução:** ${t.transOriginalOnly}`];
    }
    return [
      `- **Tradução:** ${t.transCustom}`,
      transEn.trim() ? `- **EN:** ${transEn.trim()}` : '',
      transEs.trim() ? `- **ES:** ${transEs.trim()}` : '',
    ].filter(Boolean);
  }, [transPref, transEn, transEs, t]);

  const socialLine = socialCredit ? `- **Rede social:** ${socialCredit}` : '';

  const emailBody = useMemo(() => {
    const dateVal = customDate || new Date().toISOString().slice(0, 10);

    if (mode === 'improvement') {
      return [
        t.emailGreeting,
        '',
        t.emailImpIntro,
        '',
        `- ${t.impTopicLabel}: ${impTopic}`,
        `- ${t.impDescLabel}: ${impDesc.trim() || '[ ... ]'}`,
        `- ${t.authorLabel}: ${anonymous ? t.anonymousAuthor : ownAuthor.trim() || t.anonymousAuthor}`,
        socialLine,
        '',
        anonymous ? t.emailAnonNote : t.emailSignedNote,
        '',
        t.emailThanks,
      ]
        .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
        .join('\n');
    }

    if (mode === 'poem') {
      return [
        t.emailGreeting,
        '',
        t.emailPoemIntro,
        '',
        `# ${poemTitle.trim() || '[ Título do poema ]'}`,
        `- **Autor:** ${anonymous ? t.anonymousAuthor : ownAuthor.trim() || t.anonymousAuthor}`,
        socialLine,
        `- **Categoria:** ${categoryKey}`,
        `- **Data:** ${dateVal}`,
        ...translationSummaryLines,
        '',
        poemBody.trim() || '[ Versos do poema ]',
        '',
        anonymous ? t.emailAnonNote : t.emailSignedNote,
        '',
        t.emailThanks,
      ]
        .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
        .join('\n');
    }

    if (mode === 'known') {
      return [
        t.emailGreeting,
        '',
        t.emailKnownIntro,
        '',
        `## ${quoteText.trim() || '[ ... ]'}`,
        `- **Autor:** ${knownAuthor.trim() || '[ ... ]'}`,
        sourceWork.trim() ? `- **Fonte:** ${sourceWork.trim()}` : '',
        `- **Categoria:** ${categoryKey}`,
        `- **Data:** ${dateVal}`,
        reflection.trim() ? `- **Reflexão:** ${reflection.trim()}` : '',
        ...translationSummaryLines,
        '',
        anonymous
          ? `- **${t.suggestedByPrefix}:** ${t.anonymousAuthor}`
          : ownAuthor.trim() || socialCredit
          ? `- **${t.suggestedByPrefix}:** ${[ownAuthor.trim(), socialCredit]
              .filter(Boolean)
              .join(' · ')}`
          : '',
        anonymous ? t.emailAnonNote : socialCredit || ownAuthor.trim() ? t.emailSignedNote : '',
        '',
        t.emailThanks,
      ]
        .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
        .join('\n');
    }

    return [
      t.emailGreeting,
      '',
      t.emailIntro,
      '',
      `## ${quoteText.trim() || '[ ... ]'}`,
      `- **Autor:** ${anonymous ? t.anonymousAuthor : ownAuthor.trim() || t.anonymousAuthor}`,
      socialLine,
      `- **Categoria:** ${categoryKey}`,
      `- **Data:** ${dateVal}`,
      reflection.trim() ? `- **Reflexão:** ${reflection.trim()}` : '',
      ...translationSummaryLines,
      '',
      anonymous ? t.emailAnonNote : t.emailSignedNote,
      '',
      t.emailThanks,
    ]
      .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
      .join('\n');
  }, [
    mode,
    quoteText,
    poemTitle,
    poemBody,
    knownAuthor,
    sourceWork,
    ownAuthor,
    anonymous,
    socialCredit,
    socialLine,
    customDate,
    categoryKey,
    reflection,
    translationSummaryLines,
    impTopic,
    impDesc,
    t,
  ]);

  const mailtoHref = useMemo(
    () =>
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        emailSubject
      )}&body=${encodeURIComponent(emailBody)}`,
    [emailSubject, emailBody]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      onNotify(t.copiedEmailToast(CONTACT_EMAIL));
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify(UI[lang].toasts.copyFailed);
    }
  };

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(emailBody);
      onNotify(t.copiedTemplateToast);
    } catch {
      onNotify(UI[lang].toasts.copyFailed);
    }
  };

  const renderSocialCreditBlock = () => {
    if (anonymous) return null;
    return (
      <div className="form-row">
        <label className="field">
          <span>{t.socialNetworkLabel}</span>
          <select
            value={socialNetwork}
            onChange={(e) => setSocialNetwork(e.target.value)}
          >
            <option value="">{t.socialNone}</option>
            {SOCIAL_NETWORKS.map((net) => (
              <option key={net} value={net}>
                {net}
              </option>
            ))}
            <option value="other">{t.socialOther}</option>
          </select>
        </label>

        <label className="field">
          <span>{t.socialHandleLabel}</span>
          <input
            type="text"
            maxLength={60}
            placeholder={t.socialHandlePlaceholder}
            value={socialHandle}
            onChange={(e) => setSocialHandle(e.target.value)}
          />
        </label>
      </div>
    );
  };

  const renderTranslationBlock = () => (
    <div className="field">
      <span>{t.translationLabel}</span>
      <div className="radio-stack">
        <label className="checkbox-field compact">
          <input
            type="radio"
            name="transPref"
            checked={transPref === 'authorize'}
            onChange={() => setTransPref('authorize')}
          />
          <span>{t.transAuthorize}</span>
        </label>
        <label className="checkbox-field compact">
          <input
            type="radio"
            name="transPref"
            checked={transPref === 'custom'}
            onChange={() => setTransPref('custom')}
          />
          <span>{t.transCustom}</span>
        </label>
        <label className="checkbox-field compact">
          <input
            type="radio"
            name="transPref"
            checked={transPref === 'original'}
            onChange={() => setTransPref('original')}
          />
          <span>{t.transOriginalOnly}</span>
        </label>
      </div>

      {transPref === 'custom' && (
        <div className="form-stack" style={{ marginTop: 8 }}>
          <label className="field">
            <span>{t.transEnLabel}</span>
            <textarea
              rows={mode === 'poem' ? 4 : 2}
              placeholder={t.transEnPlaceholder}
              value={transEn}
              onChange={(e) => setTransEn(e.target.value)}
            />
          </label>
          <label className="field">
            <span>{t.transEsLabel}</span>
            <textarea
              rows={mode === 'poem' ? 4 : 2}
              placeholder={t.transEsPlaceholder}
              value={transEs}
              onChange={(e) => setTransEs(e.target.value)}
            />
          </label>
        </div>
      )}
    </div>
  );

  return (
    <div className="page-stack">
      <header className="page-head fade-in">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p>
          {t.subtitlePrefix} <strong>{CONTACT_EMAIL}</strong>. {t.subtitleSuffix}
        </p>
      </header>

      <section className="callout-bar fade-in">
        <div>
          <span className="eyebrow">{t.channelLabel}</span>
          <strong className="callout-main">{CONTACT_EMAIL}</strong>
        </div>
        <div className="inline-actions">
          <button type="button" className="btn btn-line" onClick={handleCopyEmail}>
            {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
            {copiedEmail ? t.copied : t.copyEmail}
          </button>
          <a href={mailtoHref} className="btn btn-solid">
            {t.openApp} <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <section className="two-col fade-in">
        <div className="panel">
          <div className="panel-head">
            <span className="eyebrow">{t.optEyebrow}</span>
            <h2>{t.composeTitle}</h2>
            <p>{t.composeDesc}</p>
          </div>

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

          {mode === 'improvement' ? (
            <div className="form-stack">
              <label className="field">
                <span>{t.impTopicLabel}</span>
                <select
                  value={impTopicIdx}
                  onChange={(e) => setImpTopicIdx(Number(e.target.value))}
                >
                  {t.impTopics.map((topic, idx) => (
                    <option key={topic} value={idx}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>{t.impDescLabel}</span>
                <textarea
                  rows={4}
                  maxLength={600}
                  placeholder={t.impDescPlaceholder}
                  value={impDesc}
                  onChange={(e) => setImpDesc(e.target.value)}
                />
              </label>

              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                />
                <span>{t.anonSuggestionToggle}</span>
              </label>

              {!anonymous && (
                <>
                  <label className="field">
                    <span>{t.impNameLabel}</span>
                    <input
                      type="text"
                      maxLength={80}
                      placeholder={t.impNamePlaceholder}
                      value={ownAuthor}
                      onChange={(e) => setOwnAuthor(e.target.value)}
                    />
                  </label>
                  {renderSocialCreditBlock()}
                </>
              )}

              <div className="inline-actions">
                <a href={mailtoHref} className="btn btn-solid">
                  {t.sendTo(CONTACT_EMAIL)} <ArrowUpRight size={15} />
                </a>
                <button type="button" className="btn btn-line" onClick={handleCopyTemplate}>
                  <Copy size={15} /> {t.copyTemplate}
                </button>
              </div>
            </div>
          ) : mode === 'poem' ? (
            <div className="form-stack">
              <label className="field">
                <span>{t.poemTitleLabel}</span>
                <input
                  type="text"
                  maxLength={80}
                  placeholder={t.poemTitlePlaceholder}
                  value={poemTitle}
                  onChange={(e) => setPoemTitle(e.target.value)}
                />
              </label>

              <label className="field">
                <span>{t.poemBodyLabel}</span>
                <textarea
                  rows={6}
                  maxLength={2400}
                  placeholder={t.poemBodyPlaceholder}
                  value={poemBody}
                  onChange={(e) => setPoemBody(e.target.value)}
                />
              </label>

              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                />
                <span>{t.anonToggle}</span>
              </label>

              <div className="form-row">
                <label className="field">
                  <span>{t.authorLabel}</span>
                  <input
                    type="text"
                    maxLength={80}
                    disabled={anonymous}
                    placeholder={anonymous ? t.anonymousAuthor : t.authorPlaceholder}
                    value={anonymous ? '' : ownAuthor}
                    onChange={(e) => setOwnAuthor(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span>{t.dateLabel}</span>
                  <input
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    title={t.dateHint}
                  />
                </label>
              </div>

              {renderSocialCreditBlock()}

              <label className="field">
                <span>{t.categoryLabel}</span>
                <select value={categoryKey} onChange={(e) => setCategoryKey(e.target.value)}>
                  {categories.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              {renderTranslationBlock()}

              <div className="inline-actions">
                <a href={mailtoHref} className="btn btn-solid">
                  {t.sendTo(CONTACT_EMAIL)} <ArrowUpRight size={15} />
                </a>
                <button type="button" className="btn btn-line" onClick={handleCopyTemplate}>
                  <Copy size={15} /> {t.copyTemplate}
                </button>
              </div>
            </div>
          ) : (
            <div className="form-stack">
              <label className="field">
                <span>{t.quoteLabel}</span>
                <textarea
                  rows={3}
                  maxLength={360}
                  placeholder={t.quotePlaceholder}
                  value={quoteText}
                  onChange={(e) => setQuoteText(e.target.value)}
                />
              </label>

              <div className="form-row">
                {mode === 'known' ? (
                  <label className="field">
                    <span>{t.knownAuthorLabel}</span>
                    <input
                      type="text"
                      maxLength={80}
                      placeholder={t.knownAuthorPlaceholder}
                      value={knownAuthor}
                      onChange={(e) => setKnownAuthor(e.target.value)}
                    />
                  </label>
                ) : (
                  <label className="field">
                    <span>{t.authorLabel}</span>
                    <input
                      type="text"
                      maxLength={80}
                      disabled={anonymous}
                      placeholder={anonymous ? t.anonymousAuthor : t.authorPlaceholder}
                      value={anonymous ? '' : ownAuthor}
                      onChange={(e) => setOwnAuthor(e.target.value)}
                    />
                  </label>
                )}

                <label className="field">
                  <span>{t.dateLabel}</span>
                  <input
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    title={t.dateHint}
                  />
                </label>
              </div>

              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                />
                <span>{mode === 'known' ? t.anonSuggestionToggle : t.anonToggle}</span>
              </label>

              {mode === 'known' && !anonymous && (
                <label className="field">
                  <span>{t.suggestedByLabel}</span>
                  <input
                    type="text"
                    maxLength={80}
                    placeholder={t.suggestedByPlaceholder}
                    value={ownAuthor}
                    onChange={(e) => setOwnAuthor(e.target.value)}
                  />
                </label>
              )}

              {renderSocialCreditBlock()}

              <div className="form-row">
                <label className="field">
                  <span>{t.categoryLabel}</span>
                  <select value={categoryKey} onChange={(e) => setCategoryKey(e.target.value)}>
                    {categories.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>

                {mode === 'known' ? (
                  <label className="field">
                    <span>{t.sourceLabel}</span>
                    <input
                      type="text"
                      maxLength={120}
                      placeholder={t.sourcePlaceholder}
                      value={sourceWork}
                      onChange={(e) => setSourceWork(e.target.value)}
                    />
                  </label>
                ) : (
                  <label className="field">
                    <span>{t.reflectionLabel}</span>
                    <input
                      type="text"
                      maxLength={180}
                      placeholder={t.reflectionPlaceholder}
                      value={reflection}
                      onChange={(e) => setReflection(e.target.value)}
                    />
                  </label>
                )}
              </div>

              {mode === 'known' && (
                <label className="field">
                  <span>{t.reflectionLabel}</span>
                  <input
                    type="text"
                    maxLength={180}
                    placeholder={t.reflectionPlaceholder}
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                  />
                </label>
              )}

              {renderTranslationBlock()}

              <div className="inline-actions">
                <a href={mailtoHref} className="btn btn-solid">
                  {t.sendTo(CONTACT_EMAIL)} <ArrowUpRight size={15} />
                </a>
                <button type="button" className="btn btn-line" onClick={handleCopyTemplate}>
                  <Copy size={15} /> {t.copyTemplate}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="stack-col">
          {mode === 'improvement' ? (
            <div className="panel preview-card">
              <span className="eyebrow">
                {t.previewImpEyebrow} · {impTopic}
              </span>
              <p className="preview-imp-body">{impDesc.trim() || t.previewDefaultImp}</p>
              <p className="quote-card-author">
                — {anonymous ? t.anonymousAuthor : ownAuthor.trim() || t.anonymousAuthor}
                {socialCredit ? ` · ${socialCredit}` : ''}
              </p>
            </div>
          ) : mode === 'poem' ? (
            <div className="panel preview-card">
              <span className="eyebrow">
                {t.previewEyebrow(selectedCategoryLabel)}
                {formattedDate ? ` · ${formattedDate}` : ''}
              </span>
              <h3 className="preview-poem-title">
                {poemTitle.trim() || t.poemTitlePlaceholder}
              </h3>
              <p className="poem-stanza">
                {poemBody.trim() || t.poemBodyPlaceholder}
              </p>
              <p className="quote-card-author">
                — {previewAuthor}
                {socialCredit ? ` · ${socialCredit}` : ''}
              </p>
            </div>
          ) : (
            <div className="panel preview-card">
              <span className="eyebrow">
                {t.previewEyebrow(selectedCategoryLabel)}
                {formattedDate ? ` · ${formattedDate}` : ''}
              </span>
              <blockquote className="preview-quote">“{previewText}”</blockquote>
              <p className="quote-card-author">
                — {previewAuthor}
                {mode === 'known' && sourceWork.trim() ? ` (${sourceWork.trim()})` : ''}
                {mode === 'own' && socialCredit ? ` · ${socialCredit}` : ''}
              </p>
              {mode === 'known' && !anonymous && (ownAuthor.trim() || socialCredit) && (
                <p className="quote-card-date">
                  {t.suggestedByPrefix}:{' '}
                  {[ownAuthor.trim(), socialCredit].filter(Boolean).join(' · ')}
                </p>
              )}
              {reflection.trim() && <p className="quote-card-reflection">{reflection.trim()}</p>}
            </div>
          )}

          <div className="panel">
            <div className="panel-head">
              <span className="eyebrow">{t.curationEyebrow}</span>
              <h3>{t.curationTitle}</h3>
            </div>
            <ul className="bullet-list">
              {t.guidelines.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
