import type { Lang, Quote, ThemeMode } from '../types/quote';
import { BRAND } from '../brand';
import { UI } from '../i18n/translations';
import { formatDisplayDate } from './dates';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const CARD_PALETTES: Record<
  ThemeMode,
  { bg: string; panel?: string; ink: string; muted: string; line: string; accent: string; font: string; uiFont: string }
> = {
  light: {
    bg: '#faf8f5',
    ink: '#141311',
    muted: '#6c6860',
    line: 'rgba(20, 19, 17, 0.14)',
    accent: '#c2410c',
    font: '"Fraunces", Georgia, serif',
    uiFont: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  dark: {
    bg: '#111110',
    ink: '#f2f0ec',
    muted: '#9e9b94',
    line: 'rgba(242, 240, 236, 0.14)',
    accent: '#e8683a',
    font: '"Fraunces", Georgia, serif',
    uiFont: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  win98: {
    bg: '#008080',
    panel: '#c0c0c0',
    ink: '#000000',
    muted: '#2f2f2f',
    line: '#808080',
    accent: '#000080',
    font: 'Tahoma, "MS Sans Serif", Arial, sans-serif',
    uiFont: 'Tahoma, "MS Sans Serif", Arial, sans-serif',
  },
  linux: {
    bg: '#050a06',
    ink: '#33ff77',
    muted: '#1eb854',
    line: 'rgba(0, 255, 102, 0.34)',
    accent: '#00ff66',
    font: 'ui-monospace, Menlo, Consolas, monospace',
    uiFont: 'ui-monospace, Menlo, Consolas, monospace',
  },
};

export function downloadQuoteCard(
  quote: Quote,
  theme: ThemeMode = 'light',
  lang: Lang = 'pt-br'
): void {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const p = CARD_PALETTES[theme] || CARD_PALETTES.light;
  const aiLabel = UI[lang].ai.badge;

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, size, size);

  if (theme === 'win98' && p.panel) {
    // Classic Win98 window box with navy titlebar
    ctx.fillStyle = p.panel;
    ctx.fillRect(56, 56, size - 112, size - 112);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(56, size - 56);
    ctx.lineTo(56, 56);
    ctx.lineTo(size - 56, 56);
    ctx.stroke();
    ctx.strokeStyle = '#404040';
    ctx.beginPath();
    ctx.moveTo(size - 56, 56);
    ctx.lineTo(size - 56, size - 56);
    ctx.lineTo(56, size - 56);
    ctx.stroke();

    ctx.fillStyle = p.accent;
    ctx.fillRect(66, 66, size - 132, 54);
    ctx.font = `700 22px ${p.uiFont}`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`BRASA.EXE — ${quote.category.toUpperCase()}`, 86, 93);
  } else {
    ctx.strokeStyle = p.line;
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, size - 112, size - 112);
  }

  const topY = theme === 'win98' ? 168 : 132;
  ctx.font = `600 22px ${p.uiFont}`;
  ctx.fillStyle = p.muted;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const topLeft = quote.aiGenerated
    ? `${quote.category.toUpperCase()}  ·  [${aiLabel}]`
    : quote.category.toUpperCase();
  ctx.fillText(topLeft, 110, topY);

  ctx.textAlign = 'right';
  ctx.fillText(`#${String(quote.index).padStart(2, '0')}`, size - 110, topY);

  ctx.strokeStyle = p.line;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(110, topY + 42);
  ctx.lineTo(size - 110, topY + 42);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = `${theme === 'linux' ? '500 44px' : '400 54px'} ${p.font}`;
  ctx.fillStyle = p.ink;
  const lines = wrapLines(ctx, `“${quote.text}”`, size - 220);
  const lineHeight = theme === 'linux' ? 66 : 78;
  const blockHeight = lines.length * lineHeight;
  const startY = (size - blockHeight) / 2 + 14;

  lines.forEach((l, i) => {
    ctx.fillText(l, 110, startY + i * lineHeight);
  });

  ctx.font = `500 26px ${p.uiFont}`;
  ctx.fillStyle = p.muted;
  const dateText = quote.date ? formatDisplayDate(quote.date, UI[lang].locale) : '';
  const socialText = quote.authorSocial
    ? `${quote.authorSocial.handle} (${quote.authorSocial.network})`
    : '';
  const authorMeta = [dateText, socialText].filter(Boolean).join(' · ');
  ctx.fillText(
    authorMeta ? `— ${quote.author} · ${authorMeta}` : `— ${quote.author}`,
    110,
    startY + blockHeight + 36
  );

  ctx.strokeStyle = p.line;
  ctx.beginPath();
  ctx.moveTo(110, size - 156);
  ctx.lineTo(size - 110, size - 156);
  ctx.stroke();

  ctx.font = `600 30px ${p.font}`;
  ctx.fillStyle = p.ink;
  ctx.textAlign = 'left';
  ctx.fillText(BRAND.name, 110, size - 108);
  const brandW = ctx.measureText(BRAND.name).width;
  ctx.fillStyle = p.accent;
  ctx.fillText('*', 110 + brandW + 2, size - 108);

  ctx.font = `500 20px ${p.uiFont}`;
  ctx.fillStyle = p.muted;
  ctx.textAlign = 'right';
  ctx.fillText('brasa.opencaramelo.com', size - 110, size - 108);

  const link = document.createElement('a');
  link.download = `${BRAND.slug}-${lang}-${quote.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
