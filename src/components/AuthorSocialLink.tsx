import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { AuthorSocial } from '../types/quote';

interface AuthorSocialLinkProps {
  social?: AuthorSocial;
}

export const AuthorSocialLink: React.FC<AuthorSocialLinkProps> = ({ social }) => {
  if (!social) return null;
  const label = `${social.handle} · ${social.network}`;

  if (social.url) {
    return (
      <a
        href={social.url}
        target="_blank"
        rel="noreferrer"
        className="social-credit-link"
        title={`${social.network}: ${social.handle}`}
      >
        <span>{label}</span>
        <ArrowUpRight size={11} aria-hidden="true" />
      </a>
    );
  }

  return <span className="social-credit-link">{label}</span>;
};
