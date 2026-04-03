import { getDramaBySlug, getAllDramas } from '@/lib/dramas';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  const dramas = getAllDramas();
  return dramas.map((drama) => ({
    slug: drama.slug,
  }));
}

export default function DramaPage({ params }: { params: { slug: string } }) {
  const drama = getDramaBySlug(params.slug);

  if (!drama) {
    notFound();
  }

  const primaryTrope = drama.tropes.find(t => t.isPrimary) || drama.tropes[0];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back button */}
      <Link href="/" className="text-pink-600 hover:text-pink-700 mb-6 inline-block">
        ← Back to Discover
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          {drama.titleEn || drama.titleZh}
        </h1>
        <p className="text-xl text-gray-600 mb-4">{drama.titleZh}</p>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>{drama.duration} minutes</span>
          <span>•</span>
          <span>{(drama.views / 1000000).toFixed(1)}M views</span>
          <span>•</span>
          <span>{drama.channel}</span>
        </div>
      </div>

      {/* YouTube Player */}
      <div className="aspect-video mb-8 rounded-lg overflow-hidden bg-black">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${drama.videoId}`}
          title={drama.titleEn || drama.titleZh}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {/* Tropes */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Tropes</h2>
        <div className="flex flex-wrap gap-3">
          {drama.tropes.map((trope) => (
            <div
              key={trope.name}
              className="inline-flex items-center px-4 py-2 rounded-lg border-2"
              style={{ borderColor: trope.color }}
            >
              <span className="mr-2 text-2xl">{trope.emoji}</span>
              <div>
                <div className="font-medium">{trope.name}</div>
                <div className="text-sm text-gray-600">{trope.nameZh}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cultural Context Card */}
      {drama.culturalNote && (
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-6 mb-8">
          <div className="flex items-start">
            <span className="text-4xl mr-4">{primaryTrope?.emoji}</span>
            <div>
              <h3 className="font-bold text-lg mb-2 text-amber-900">
                Cultural Context: {primaryTrope?.name}
              </h3>
              <p className="text-gray-800 leading-relaxed mb-4">
                {drama.culturalNote}
              </p>
              {drama.kdramaLike && (
                <p className="text-sm text-amber-800 font-medium">
                  💡 K-drama equivalent: <span className="underline">{drama.kdramaLike}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Coming Soon: Ratings & Lists */}
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <h3 className="text-xl font-bold mb-2">Coming Soon</h3>
        <p className="text-gray-600">
          Rate this drama, add to your watchlist, and see what similar-taste curators recommend.
        </p>
      </div>
    </main>
  );
}
