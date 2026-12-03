import React from 'react';
import type { SocialPlatform } from '../../types/socialmedia';
import { socialData, socialMediaIconMap } from '../../data/socialMedia';

interface SocialIconsListProps {
  list: SocialPlatform[];
  showIcons?: boolean;
  className?: string;
}

export const SocialIconsList: React.FC<SocialIconsListProps> = ({
  list,
  showIcons = true,
  className = '',
}) => {
  return (
    <ul className={`list-unstyled d-flex flex-wrap gap-3 mb-0 ${className}`}>
      {list.map((platformKey) => {
        const info = socialData[platformKey];

        // Skip rendering if the platform key has no matching data entry
        if (!info) return null;

        return (
          <li key={platformKey}>
            <a
              href={info.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={info.label}
              className="d-inline-flex align-items-center gap-2 text-decoration-none text-reset"
            >
              {showIcons && (
                <span className="d-inline-flex align-items-center" aria-hidden="true">
                  {socialMediaIconMap[platformKey]}
                </span>
              )}
              <span>{info.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
};