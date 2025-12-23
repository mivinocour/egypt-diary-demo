import { getPostBySlug, getPosts } from '@/app/lib/posts';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-mist-50 font-sans text-pine-500">
      <nav className="py-6 px-6 border-b border-mist-200 bg-mist-100 flex justify-between items-center sticky top-0 z-10 opacity-95">
        <Link href="/" className="text-xl font-serif text-pine-900 hover:text-fern-600 transition-colors">
          Desert Diary
        </Link>
        <Link href="/" className="text-sm uppercase tracking-widest text-fern-600 hover:text-pine-900 transition-colors">
          Back to List
        </Link>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <header className="mb-12 text-center">
          <div className="text-fern-600 uppercase tracking-widest text-sm font-bold mb-4">
            {post.date}
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-pine-900 leading-tight">
            {post.title}
          </h1>
        </header>

        <article
          className="prose prose-lg prose-headings:font-serif prose-headings:text-pine-900 prose-p:text-pine-500 prose-a:text-fern-600 hover:prose-a:text-fern-500 mx-auto"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-16 pt-8 border-t border-mist-200 text-center">
           <Link href="/" className="inline-block border border-fern-500 text-fern-600 px-8 py-3 uppercase tracking-widest text-sm hover:bg-fern-500 hover:text-white transition-colors">
             Return Home
           </Link>
        </div>
      </main>
    </div>
  );
}
