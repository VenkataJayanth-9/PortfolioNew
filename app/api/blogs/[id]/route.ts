import { NextRequest, NextResponse } from 'next/server';
import { readCollection, updateOne, deleteOne, writeCollection } from '@/lib/db';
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

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const blogs = ensureBlogs();
    const blog = blogs.find((b) => b.id === params.id || b.slug === params.id);

    if (!blog) {
      return NextResponse.json({ success: false, error: 'Blog post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: blog });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch blog post' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updates: Partial<BlogPost> = {
      ...body,
      updatedAt: new Date().toISOString(),
    };

    if (updates.content) {
      const wordsPerMinute = 200;
      updates.readTime = Math.max(1, Math.ceil(updates.content.split(/\s+/).length / wordsPerMinute));
    }

    const updated = updateOne<BlogPost>('blogs', params.id, updates);

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Blog post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to update blog post' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const deleted = deleteOne('blogs', params.id);

    if (!deleted) {
      return NextResponse.json({ success: false, error: 'Blog post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Blog post deleted' });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to delete blog post' }, { status: 500 });
  }
}
