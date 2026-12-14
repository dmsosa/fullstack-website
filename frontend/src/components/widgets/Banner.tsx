import React from 'react';
import type { HeadingSize, THeadingTag } from '../../types/common';

export interface BannerProps {
  title: string;
  size?: HeadingSize;
  eyebrow?: string;
  lead?: string;
  img?: string;
  imgCaption?: string;
  className?: string;
  variant?: 'page' | 'section';
  id?: string;
}

export const Banner: React.FC<BannerProps> = ({
  title,
  size,
  eyebrow,
  lead,
  img,
  imgCaption,
  className = '',
  variant = 'page',
  id,
}) => {
  const resolvedSize = size ?? (variant === 'section' ? 2 : 1);
  const HeadingTag = `h${resolvedSize}` as THeadingTag;

  if (variant === 'section') {
    return (
      <header id={id} className={`section-banner ${className}`.trim()}>
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <HeadingTag className="section-banner__title">{title}</HeadingTag>
        </div>
        {lead && <p className="section-banner__lead">{lead}</p>}
      </header>
    );
  }

  return (
    <header id={id} className={`page-banner ${className}`.trim()}>
      <div className="page-banner__head">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <HeadingTag className="page-banner__title">{title}</HeadingTag>
        {lead && <p className="page-banner__lead">{lead}</p>}
      </div>
      {img && (
        <figure className="page-banner__figure">
          <img src={img} alt={`Banner image: ${title}`} />
          {imgCaption && <figcaption>{imgCaption}</figcaption>}
        </figure>
      )}
    </header>
  );
};

export default Banner;
