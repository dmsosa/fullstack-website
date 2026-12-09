import React, { useMemo } from 'react';
import type { HeadingSize, THeadingTag } from '../../types/common';
import { FaBook } from 'react-icons/fa';

export interface BannerContentProps {
  title: string;
  size: HeadingSize;
  color?: string;
  img?: string;
  imgCaption?: string;
  className?: string;
}

export const BannerContent: React.FC<BannerContentProps> = ({
  title,
  size,
  className = '',
  color = "warning",
  img = undefined,
  imgCaption = undefined,
}) => {
  
    const HeadingTag = `h${size}` as THeadingTag
    return (
        <div className={`container-fluid px-5 py-4 banner ${className} bg-${color} mb-5`}>
            <div className="d-flex flex-column align-items-center justify-content-center justify-content-md-start">
            <HeadingTag className={`fw-bold h${size} mb-3`}>{title}</HeadingTag>
            <FaBook></FaBook>
            </div>
            {img && 
            <figure className='figure'>
                <img src={img} alt={`Banner image: ${title}`} className='w-100 d-block figure-img'></img>
                {imgCaption &&<figcaption className='figure-figcaption'>
                    {imgCaption}
                </figcaption>}
            </figure>}
        </div>
    );
};