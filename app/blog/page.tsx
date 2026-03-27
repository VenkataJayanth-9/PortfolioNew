import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/types';
import { defaultBlogPosts } from '@/lib/defaults';
import { format } from 'date-fns';

async function getBlogs(): Promise<BlogPost[]> {
  try {
    const base = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const res = await fetch(`${base}/api/blogs?published=true`, { cache: 'no-store' });
    if (!res.ok) return defaultBlogPosts.filter((p) => p.published);
    const data = await res.json();
    return data.data || [];
  } catch {
    return defaultBlogPosts.filter((p) => p.published);
  }
}

export default async function BlogPage() {
  const posts = await getBlogs();
  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      {/* Header */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-[#7B2FFF]/10 blur-[100px] rounded-full" />
        <div className="relative max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#A0A0C0] hover:text-[#00D9FF] transition-colors mb-8 text-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Portfolio
          </Link>
          <h1 className="text-5xl sm:text-6xl font-display font-800 mb-4">
            The <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-[#A0A0C0] text-lg max-w-xl">
            Thoughts on software development, architecture, and the craft of building things.
          </p>

          {/* Tags */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {allTags.map((tag) => (
                <span key={tag} className="tag cursor-pointer hover:bg-[#00D9FF]/15 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {posts.length === 0 ? (
          <div className="text-center py-24 text-[#505070]">
            <div className="text-5xl mb-4">✍️</div>
            <p className="text-xl font-display">No posts yet</p>
            <p className="text-sm mt-2">Check back soon!</p>
          </div>
        ) : (
          <>
            {/* Featured post */}
            {posts[0] && (
              <Link href={`/blog/${posts[0].slug}`} className="block mb-12 card card-glow overflow-hidden group">
                <div className="flex flex-col lg:flex-row">
                  <div className="relative h-64 lg:h-auto lg:w-2/5 bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1A] overflow-hidden flex-shrink-0">
                    {posts[0].coverImage ? (
                      <Image src={posts[0].coverImage} alt={posts[0].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-mono text-[#1E1E35]">{'{ }'}</span>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#7B2FFF]/10 to-[#00D9FF]/10" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-[#00D9FF]/10 border border-[#00D9FF]/30 rounded-full text-[#00D9FF] text-xs font-mono">
                      Featured
                    </div>
                  </div>
                  <div className="p-8 lg:p-10 flex flex-col justify-center flex-1">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {posts[0].tags.slice(0, 4).map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-700 text-[#F0F0FF] mb-3 group-hover:text-[#00D9FF] transition-colors leading-tight">
                      {posts[0].title}
                    </h2>
                    <p className="text-[#A0A0C0] leading-relaxed mb-6 line-clamp-3">{posts[0].excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-[#505070]">
                      <span>{format(new Date(posts[0].createdAt), 'MMMM d, yyyy')}</span>
                      <span>·</span>
                      <span>{posts[0].readTime} min read</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Rest of posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.slice(1).map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="card card-glow overflow-hidden group block">
                  <div className="relative h-48 bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1A] overflow-hidden">
                    {post.coverImage ? (
                      <Image src={post.coverImage} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-mono text-[#1E1E35]">{'{ }'}</span>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#7B2FFF]/5 to-[#00D9FF]/5" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {post.tags.slice(0, 3).map((t) => <span key={t} className="tag text-xs">{t}</span>)}
                    </div>
                    <h3 className="font-display font-600 text-[#F0F0FF] leading-snug mb-2 group-hover:text-[#00D9FF] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-[#A0A0C0] text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-[#505070] pt-4 border-t border-[#1E1E35]">
                      <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                      <span>{post.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
