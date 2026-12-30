import React from 'react';
import { Sparkles } from 'lucide-react';
import type { Lang } from '../types/quote';
import { UI } from '../i18n/translations';

interface AiBadgeProps {
  lang: Lang;
}

export const AiBadge: React.FC<AiBadgeProps> = ({ lang }) => {
  const ai = UI[lang].ai;
  return (
    <span className="ai-tag" title={ai.tooltip} aria-label={ai.tooltip}>
      <Sparkles size={11} aria-hidden="true" />
      <span>{ai.badge}</span>
    </span>
  );
};
