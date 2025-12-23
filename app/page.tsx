import Link from 'next/link';
import { getPostSummaries } from './lib/posts';

export default function Home() {
  const posts = getPostSummaries();

  return (
    <div className="min-h-screen font-sans">
      <header className="py-12 px-6 text-center border-b border-sand-200 bg-sand-100">
        <h1 className="text-4xl md:text-5xl font-serif text-nile-blue-900 mb-4 tracking-wide">
          Desert Diary
        </h1>
        <p className="text-lg text-gold-600 uppercase tracking-widest">
          A Journey Through Egypt
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid gap-12">
          {posts.map((post) => (
            <article key={post.slug} className="group">
              <Link href={`/posts/${post.slug}`} className="block">
                <div className="border-l-4 border-gold-500 pl-6 py-2 transition-all group-hover:border-nile-blue-500 group-hover:pl-8">
                  <div className="text-sm text-gold-600 mb-2 uppercase tracking-wider font-semibold">
                    {post.date}
                  </div>
                  <h2 className="text-3xl font-serif text-nile-blue-900 mb-3 group-hover:text-gold-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-nile-blue-500 leading-relaxed max-w-2xl">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 text-sm font-semibold text-nile-blue-900 group-hover:underline decoration-gold-500 underline-offset-4">
                    Read Entry &rarr;
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-nile-blue-500 opacity-60 mt-12 border-t border-sand-200">
        &copy; {new Date().getFullYear()} Desert Diary. Built with Next.js & Tailwind.
      </footer>
    </div>
  );
}
