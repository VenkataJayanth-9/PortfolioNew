'use client';
import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/types';
import { format } from 'date-fns';

export default function BlogSection({ posts }: { posts: BlogPost[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const published = posts.filter((p) => p.published);

  return (
    <section id="blog" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0F0F1A]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono text-[#00D9FF] mb-1 tracking-widest uppercase">07 / Blog</p>
            <h2 className="text-3xl sm:text-4xl font-display font-700">Latest Articles</h2>
          </div>
          <Link
            href="/blog"
            className="text-sm text-[#00D9FF] hover:text-[#F0F0FF] transition-colors flex items-center gap-1"
          >
            View all articles
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {published.length === 0 ? (
          <div className="text-center py-16 text-[#505070]">
            <p className="text-lg mb-2">No blog posts yet</p>
            <p className="text-sm">Check back soon for articles!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {published.slice(0, 6).map((post, i) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className={`card card-glow overflow-hidden group block transition-all duration-500 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Cover image */}
                <div className="relative h-48 bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1A] overflow-hidden">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-4xl font-mono text-[#1E1E35] select-none">
                        {'{ }'}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-[#7B2FFF]/5 to-[#00D9FF]/5" />
                    </div>
                  )}
                </div>

                <div className="p-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag text-xs">{tag}</span>
                    ))}
                  </div>

                  <h3 className="font-display font-600 text-[#F0F0FF] leading-snug mb-2 group-hover:text-[#00D9FF] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[#A0A0C0] text-sm leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-[#505070] pt-4 border-t border-[#1E1E35]">
                    <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                    <span>{post.readTime} min read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
