import React from 'react';
import { Link } from 'react-router';
import { websiteData } from '../../data/website';

export interface BrandLogoProps {
    dark?: boolean,
    showImg?: boolean,
    showText?: boolean,
    asRow?: boolean,
    size?: number,
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
    dark = false,
    showImg = false,
    showText = true,
    asRow = true,
    size = 1,
}) => {
  return (
    <Link to="/" className={`${dark ? 'text-light' : 'text-body'} brand-logo d-flex flex-${asRow ? 'row' : 'column'} text-decoration-none fs-${size}`}>
        {showText && <span>{websiteData.brand_name}</span>}
        {showImg && <img src={websiteData.brand_logo} alt={`${websiteData.brand_name}'s logo`}></img>}
    </Link>
  );
};
