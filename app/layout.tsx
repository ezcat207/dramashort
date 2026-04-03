import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DramaShort - Letterboxd for Chinese Short Dramas',
  description: 'Track your binges, discover hidden gems from curators who get your taste, and understand the cultural tropes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <a href="/" className="text-2xl font-bold text-pink-600">
                  DramaShort
                </a>
                <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                  <a href="/" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                    Discover
                  </a>
                  <a href="/tropes" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                    Tropes
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
