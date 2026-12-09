import React, { useMemo } from 'react';
import type { HeadingSize, THeadingTag } from '../../types/common';

export interface HeadingParagraphProps {
  title: string;
  size: HeadingSize;
  desc: string;
  maxChunkSize?: number;
  className?: string;
}

const splitTextIntoChunks = (text: string, maxLength: number): string[] => {
  if (!text || !text.trim()) return [];

  const words = text.split(' ');
  const chunks: string[] = [];
  let currentChunk = '';

  for (const word of words) {
    if (!currentChunk) {
      currentChunk = word;
    } else if (currentChunk.length + 1 + word.length <= maxLength) {
      currentChunk += ` ${word}`;
    } else {
      chunks.push(currentChunk);
      currentChunk = word;
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks;
};

export const HeadingParagraph: React.FC<HeadingParagraphProps> = ({
  title,
  size,
  desc,
  maxChunkSize = 500,
  className = '',
}) => {
  

  const paragraphs = useMemo(
    () => splitTextIntoChunks(desc, maxChunkSize),
    [desc, maxChunkSize]
  );
    const HeadingTag = `h${size}` as THeadingTag
    return (
        <div className={`mb-5 ${className}`.trim()}>
        <HeadingTag className="fw-bold mb-3">{title}</HeadingTag>
        {paragraphs.map((chunk, index) => (
            <p key={index} className="mb-3">
            {chunk}
            </p>
        ))}
        </div>
    );
};