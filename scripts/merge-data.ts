import * as fs from 'fs';
import * as path from 'path';

const DATA_DIR = '/Volumes/Lexar/oneweekoneproject/shortdata';

// Read source files
const doubanData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'cache/manual/douban-data.json'), 'utf-8'));
const youtubeData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'cache/manual/youtube-metadata.json'), 'utf-8'));
const tropesData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'analysis/drama-tropes.json'), 'utf-8'));

// Merge drama data
const mergedDramas = youtubeData.items.map((ytItem: any) => {
  const videoId = ytItem.id;
  const douban = doubanData.dramas[videoId] || {};
  const slug = (ytItem.snippet.titleEnglish || ytItem.snippet.titleChinese || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 50);
  
  return {
    id: videoId,
    slug: slug || videoId,
    titleZh: ytItem.snippet.titleChinese || douban.titleZh || ytItem.snippet.title,
    titleEn: ytItem.snippet.titleEnglish || douban.titleEn || null,
    videoId,
    duration: Math.round((ytItem.contentDetails?.durationMinutes || 0)),
    views: ytItem.statistics?.viewCountNumber || 0,
    channel: ytItem.snippet.channelTitle,
    channelId: ytItem.snippet.channelId,
    channelUrl: `https://www.youtube.com/channel/${ytItem.snippet.channelId}`,
    thumbnail: ytItem.snippet.thumbnails?.maxres?.url || ytItem.snippet.thumbnails?.high?.url,
    uploadDate: ytItem.snippet.publishedAt,
    doubanId: douban.doubanId,
    doubanUrl: douban.doubanUrl,
    rating: douban.rating,
    ratingNote: douban.ratingNote,
    director: douban.director,
    cast: douban.cast || [],
    episodeCount: douban.episodeCount,
    airDate: douban.airDate,
    country: douban.country,
    tags: douban.tags || [],
    description: douban.description || ytItem.snippet.description,
    tropes: [],
    tier: douban.doubanId ? 'premium' : 'basic'
  };
});

// Save merged data
const outputPath = path.join(__dirname, '../lib/dramas-data.json');
fs.writeFileSync(outputPath, JSON.stringify({
  generatedAt: new Date().toISOString(),
  total: mergedDramas.length,
  premium: mergedDramas.filter((d: any) => d.tier === 'premium').length,
  dramas: mergedDramas,
  tropes: tropesData.tropeLibrary
}, null, 2));

console.log(`✅ Merged ${mergedDramas.length} dramas to ${outputPath}`);
console.log(`   Premium: ${mergedDramas.filter((d: any) => d.tier === 'premium').length}`);
console.log(`   Basic: ${mergedDramas.filter((d: any) => d.tier === 'basic').length}`);
