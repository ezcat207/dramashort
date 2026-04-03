import { Drama, Trope } from './types';

// Trope definitions
export const TROPES: Record<string, Trope> = {
  ceo_romance: {
    name: 'CEO Romance',
    nameZh: '霸总恋爱',
    description: 'Wealthy, powerful male lead falls for an ordinary or low-status female lead',
    emoji: '💼',
    color: '#FF6B9D',
  },
  revenge: {
    name: 'Revenge Plot',
    nameZh: '复仇爽文',
    description: 'Protagonist seeks revenge against those who wronged them',
    emoji: '⚔️',
    color: '#FF4757',
  },
  contract_marriage: {
    name: 'Contract Marriage',
    nameZh: '契约婚姻',
    description: 'Fake or arranged marriage that evolves into genuine romance',
    emoji: '💍',
    color: '#FF6348',
  },
  secret_identity: {
    name: 'Secret Identity',
    nameZh: '隐藏身份',
    description: 'Hidden wealth, disguised status, or double life',
    emoji: '🎭',
    color: '#341F97',
  },
  cinderella: {
    name: 'Cinderella Story',
    nameZh: '灰姑娘逆袭',
    description: 'Low-status woman rises through love or talent',
    emoji: '👑',
    color: '#F9CA24',
  },
  second_chance: {
    name: 'Second Chance',
    nameZh: '重生逆袭',
    description: 'Reborn or time-travel protagonist rewrites their fate',
    emoji: '🔄',
    color: '#5F27CD',
  },
};

// Premium dramas with complete data
export const premiumDramas: Drama[] = [
  {
    id: 'zrO_my-AAVk',
    slug: 'ceo-cinderella',
    titleZh: '灰姑娘遇霸总',
    titleEn: "The CEO's Cinderella",
    videoId: 'zrO_my-AAVk',
    duration: 124,
    views: 14232978,
    channel: '朝朝短剧',
    channelId: 'UCExample',
    channelUrl: 'https://www.youtube.com/channel/UCExample',
    thumbnail: 'https://i.ytimg.com/vi/zrO_my-AAVk/maxresdefault.jpg',
    uploadDate: '2024-01-01',
    tropes: [
      { ...TROPES.ceo_romance, isPrimary: true },
      { ...TROPES.cinderella, isPrimary: false },
    ],
    culturalNote: '霸总 (bà zǒng) or "domineering CEO" is one of the most popular C-drama archetypes. Unlike Western romance where relationships are built on equality, the CEO romance celebrates power imbalance - a wealthy, commanding male lead who "protects" the female lead. Think Business Proposal, but with 10x more possessiveness.',
    kdramaLike: 'Business Proposal',
    tier: 'premium',
  },
  {
    id: 'Example2',
    slug: '18-contract-marriage',
    titleZh: '十八岁的契约婚姻',
    titleEn: '18-Year-Old Contract Marriage',
    videoId: 'Example2',
    duration: 93,
    views: 3100000,
    channel: '盛世短剧',
    channelId: 'UCExample2',
    channelUrl: 'https://www.youtube.com/channel/UCExample2',
    thumbnail: 'https://i.ytimg.com/vi/Example2/maxresdefault.jpg',
    uploadDate: '2024-02-01',
    tropes: [
      { ...TROPES.contract_marriage, isPrimary: true },
      { ...TROPES.secret_identity, isPrimary: false },
    ],
    culturalNote: 'Contract marriages (契约婚姻) are everywhere in C-dramas because they solve a narrative problem: how do strangers become intimate quickly? In Chinese culture, marriage carries serious family/social weight, so a "fake" marriage creates dramatic tension while justifying physical proximity. Similar to K-drama "fake dating" trope but with higher stakes.',
    kdramaLike: 'Marriage Not Dating',
    tier: 'premium',
  },
  {
    id: 'Example3',
    slug: 'after-rebirth',
    titleZh: '重生之恶女不作妖',
    titleEn: 'After Rebirth, the Evil Girl Reforms',
    videoId: 'Example3',
    duration: 96,
    views: 3200000,
    channel: 'Beagle Short Drama Studio',
    channelId: 'UCExample3',
    channelUrl: 'https://www.youtube.com/channel/UCExample3',
    thumbnail: 'https://i.ytimg.com/vi/Example3/maxresdefault.jpg',
    uploadDate: '2024-03-01',
    tropes: [
      { ...TROPES.second_chance, isPrimary: true },
      { ...TROPES.revenge, isPrimary: false },
    ],
    culturalNote: 'Rebirth/transmigration (穿越/重生) dramas satisfy the universal desire for a "do-over." The protagonist uses future knowledge to avoid past mistakes and punish enemies. This trope connects to Chinese concepts of fate (命运) and karma (因果报应) - you get a second chance to rewrite your destiny.',
    kdramaLike: 'The Glory (revenge) + Mr. Queen (time travel)',
    tier: 'premium',
  },
];

export function getAllDramas(): Drama[] {
  return premiumDramas;
}

export function getDramaBySlug(slug: string): Drama | undefined {
  return premiumDramas.find(d => d.slug === slug);
}

export function getDramasByTrope(tropeName: string): Drama[] {
  return premiumDramas.filter(d =>
    d.tropes.some(t => t.name === tropeName)
  );
}

export function getTropesList(): Trope[] {
  return Object.values(TROPES);
}
