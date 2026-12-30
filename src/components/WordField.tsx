import React, { useMemo } from 'react';
import type { Keyword } from '../types/quote';

interface WordFieldProps {
  keywords: Keyword[];
  activeWord: string | null;
  onPick: (word: string) => void;
  ariaLabel: string;
  rows?: number;
}

function seededShuffle<T>(list: T[], seed: number): T[] {
  const copy = [...list];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const WordField: React.FC<WordFieldProps> = ({
  keywords,
  activeWord,
  onPick,
  ariaLabel,
  rows = 9,
}) => {
  const maxCount = keywords[0]?.quoteIds.length || 1;

  const lines = useMemo(() => {
    // Keep the word wall crisp and responsive as the archive grows
    const visible = keywords.slice(0, 96);
    const shuffled = seededShuffle(visible, 11);
    const buckets: Keyword[][] = Array.from({ length: rows }, () => []);
    shuffled.forEach((kw, i) => buckets[i % rows].push(kw));

    return buckets.map((bucket, r) => {
      if (bucket.length === 0) return bucket;
      const filled = [...bucket];
      let k = 1;
      while (filled.length < 14) {
        filled.push(...seededShuffle(bucket, r * 31 + k++));
      }
      return filled;
    });
  }, [keywords, rows]);

  return (
    <div className="word-field" role="group" aria-label={ariaLabel}>
      {lines.map((line, r) => (
        <div
          key={r}
          className={`word-row ${r % 2 ? 'is-reverse' : ''}`}
          style={{ '--row-duration': `${115 + ((r * 21) % 55)}s` } as React.CSSProperties}
        >
          <div className="word-track">
            {[0, 1].map((copy) =>
              line.map((kw, i) => {
                const weight = kw.quoteIds.length / maxCount;
                const isActive = activeWord === kw.word;
                return (
                  <button
                    key={`${copy}-${i}-${kw.word}`}
                    type="button"
                    className={`word-btn ${isActive ? 'is-active' : ''} ${
                      weight >= 0.5 ? 'is-strong' : ''
                    }`}
                    onClick={() => onPick(kw.word)}
                    tabIndex={copy === 0 && i < Math.ceil(keywords.length / rows) ? 0 : -1}
                    aria-hidden={copy === 1 ? true : undefined}
                    aria-pressed={isActive}
                    title={`${kw.word} (${kw.quoteIds.length})`}
                  >
                    {kw.word}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
