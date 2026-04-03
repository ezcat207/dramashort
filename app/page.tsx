import { getAllDramas, getTropesList } from '@/lib/dramas';
import Link from 'next/link';

export default function Home() {
  const dramas = getAllDramas();
  const tropes = getTropesList();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Track Your C-Drama Binges
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Like Letterboxd, but for Chinese short dramas. Discover hidden gems,
          understand cultural tropes, and find curators who get your taste.
        </p>
      </div>

      {/* Trope Filters */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Browse by Trope</h2>
        <div className="flex flex-wrap gap-3">
          {tropes.map((trope) => (
            <Link
              key={trope.name}
              href={`/tropes/${trope.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="inline-flex items-center px-4 py-2 rounded-full border-2 hover:shadow-md transition"
              style={{ borderColor: trope.color }}
            >
              <span className="mr-2 text-2xl">{trope.emoji}</span>
              <span className="font-medium">{trope.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Drama Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">
          Premium Collection ({dramas.length} dramas)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dramas.map((drama) => (
            <Link
              key={drama.id}
              href={`/drama/${drama.slug}`}
              className="group bg-white rounded-lg shadow-sm hover:shadow-lg transition overflow-hidden"
            >
              <div className="aspect-video relative overflow-hidden bg-gray-200">
                <img
                  src={drama.thumbnail}
                  alt={drama.titleEn || drama.titleZh}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-1">
                  {drama.titleEn || drama.titleZh}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{drama.titleZh}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{drama.duration} min</span>
                  <span>{(drama.views / 1000000).toFixed(1)}M views</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {drama.tropes.slice(0, 2).map((trope) => (
                    <span
                      key={trope.name}
                      className="inline-flex items-center px-2 py-1 rounded text-xs font-medium text-white"
                      style={{ backgroundColor: trope.color }}
                    >
                      <span className="mr-1">{trope.emoji}</span>
                      {trope.name}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Coming Soon: Track Your Watchlist</h2>
        <p className="text-lg mb-6 opacity-90">
          Rate dramas, create lists, follow curators with similar taste.
        </p>
        <p className="text-sm opacity-75">
          🚀 MVP launching in 4 weeks
        </p>
      </div>
    </main>
  );
}
