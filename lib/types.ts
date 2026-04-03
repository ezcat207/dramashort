// Core type definitions for DramaShort

export interface Trope {
  name: string;
  nameZh: string;
  description: string;
  emoji: string;
  color: string;
  isPrimary?: boolean;
}

export interface Drama {
  id: string; // videoId
  slug: string;
  titleZh: string;
  titleEn: string | null;

  // YouTube data
  videoId: string;
  duration: number; // minutes
  views: number;
  channel: string;
  channelId: string;
  channelUrl: string;
  thumbnail: string;
  uploadDate: string;

  // Douban data (if available)
  doubanId?: string;
  doubanUrl?: string;
  rating?: number | null;
  ratingNote?: string;
  director?: string | null;
  cast?: string[];
  episodeCount?: number;
  airDate?: string;
  country?: string;
  tags?: string[];
  description?: string;

  // Tropes & Cultural Context
  tropes: Trope[];
  culturalNote?: string;
  kdramaLike?: string;

  // Tier (for data quality)
  tier: 'premium' | 'basic';
}

export interface CulturalNote {
  tropeName: string;
  nameZh: string;
  emoji: string;
  explanation: string;
  kdramaEquivalent: string;
  examples: string[];
}

export interface UserList {
  id: string;
  title: string;
  description?: string;
  dramaIds: string[];
  isPublic: boolean;
  createdBy: string;
  createdAt: string;
}

export interface Rating {
  userId: string;
  dramaId: string;
  stars: number; // 1-5
  watchedAt: string;
}
