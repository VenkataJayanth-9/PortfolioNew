import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { readCollection, insertOne, writeCollection } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { BlogPost } from '@/lib/types';
import { defaultBlogPosts } from '@/lib/defaults';

function ensureBlogs(): BlogPost[] {
  let blogs = readCollection<BlogPost>('blogs');
  if (blogs.length === 0) {
    writeCollection('blogs', defaultBlogPosts);
    return defaultBlogPosts;
  }
  return blogs;
}

function estimateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const publishedOnly = searchParams.get('published') !== 'false';
    const tag = searchParams.get('tag');

    let blogs = ensureBlogs();

    if (publishedOnly) {
      blogs = blogs.filter((b) => b.published);
    }

    if (tag) {
      blogs = blogs.filter((b) => b.tags.includes(tag));
    }

    blogs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ success: true, data: blogs });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch blogs' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { title, content, excerpt, tags, published, coverImage } = body;

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: 'Title and content are required' },
        { status: 400 }
      );
    }

    const blogs = ensureBlogs();
    let slug = generateSlug(title);
    const existingSlug = blogs.find((b) => b.slug === slug);
    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    const newPost: BlogPost = {
      id: uuidv4(),
      title: title.trim(),
      slug,
      content: content.trim(),
      excerpt: excerpt?.trim() || content.substring(0, 200) + '...',
      tags: Array.isArray(tags) ? tags : [],
      published: published ?? false,
      coverImage: coverImage || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      readTime: estimateReadTime(content),
    };

    const saved = insertOne('blogs', newPost);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create blog post' }, { status: 500 });
  }
}
