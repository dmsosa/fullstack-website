import { FaInstagram, FaLinkedinIn, FaGlobe, FaTwitter, FaYoutube } from 'react-icons/fa';
import type { SocialMediaType, SocialNameToIconMap } from '../types/socialmedia';

export const socialData: SocialMediaType = {
  portfolio: { label: 'Portfolio', url: 'https://example.com/lucia' },
  twitter: { label: 'TikTok', url: 'https://www.tiktok.com/es' },
  instagram: { label: 'Instagram', url: 'https://instagram.com/luciamartin' },
  linkedin: { label: 'LinkedIn', url: 'https://linkedin.com/in/luciamartin' },
};

export const socialMediaIconMap: SocialNameToIconMap = {
  instagram: <FaInstagram />,
  linkedin: <FaLinkedinIn />,
  portfolio: <FaGlobe />,
  twitter: <FaTwitter />,
  youtube: <FaYoutube />,
};
