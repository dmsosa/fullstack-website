import type { ReactNode } from "react";

// Union type of supported social networks
export type SocialPlatform = 'instagram' | 'linkedin' | 'portfolio' | 'twitter' | 'youtube';

// Shape of an individual social media entry
export interface SocialMediaItem {
  label: string;
  url: string;
}

// Dictionary mapping platform keys to their details (Partial allows omitting unused platforms)
export type SocialMediaType = Partial<Record<SocialPlatform, SocialMediaItem>>;

// Map linking each platform key to its corresponding React icon element
export type SocialNameToIconMap = Record<SocialPlatform, ReactNode>;
