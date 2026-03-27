import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BlogPost } from '@/lib/types';
import { defaultBlogPosts } from '@/lib/defaults';
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const base = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const res = await fetch(`${base}/api/blogs/${slug}`, { cache: 'no-store' });
    if (!res.ok) {
      const fallback = defaultBlogPosts.find((p) => p.slug === slug || p.id === slug);
      return fallback || null;
    }
    const data = await res.json();
    return data.data || null;
  } catch {
    return defaultBlogPosts.find((p) => p.slug === slug) || null;
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post || !post.published) notFound();

  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      {/* Hero */}
      <div className="relative">
        {post.coverImage ? (
          <div className="relative h-72 sm:h-96 overflow-hidden">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0F]/40 to-[#0A0A0F]" />
          </div>
        ) : (
          <div className="h-32 bg-gradient-to-br from-[#7B2FFF]/10 to-[#00D9FF]/10 grid-bg" />
        )}
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className={post.coverImage ? '-mt-16 relative z-10' : 'pt-12'}>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#A0A0C0] hover:text-[#00D9FF] transition-colors mb-6 text-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            All Articles
          </Link>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-800 text-[#F0F0FF] leading-tight mb-4">
            {post.title}
          </h1>

          <p className="text-[#A0A0C0] text-lg mb-6 leading-relaxed">{post.excerpt}</p>

          <div className="flex items-center gap-4 text-sm text-[#505070] pb-8 mb-8 border-b border-[#1E1E35]">
            <span>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</span>
            <span>·</span>
            <span>{post.readTime} min read</span>
            {post.updatedAt !== post.createdAt && (
              <>
                <span>·</span>
                <span>Updated {format(new Date(post.updatedAt), 'MMM d, yyyy')}</span>
              </>
            )}
          </div>

          {/* Article body */}
          <article className="prose-dark">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </article>

          {/* Footer nav */}
          <div className="mt-12 pt-8 border-t border-[#1E1E35] flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/blog"
              className="flex items-center gap-2 text-[#A0A0C0] hover:text-[#00D9FF] transition-colors text-sm"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to blog
            </Link>
            <Link
              href="/#contact"
              className="flex items-center gap-2 text-sm text-[#00D9FF] hover:text-[#F0F0FF] transition-colors"
            >
              Get in touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
