'use client';
import { useEffect, useState, useCallback } from 'react';
import { BlogPost } from '@/lib/types';
import { format } from 'date-fns';

type EditorMode = 'list' | 'create' | 'edit';

const EMPTY_FORM = {
  title: '',
  excerpt: '',
  content: '',
  tags: '',
  published: false,
  coverImage: '',
};

export default function DashboardBlogsPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<EditorMode>('list');
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [preview, setPreview] = useState(false);

  const getToken = () => localStorage.getItem('admin_token') || '';

  const fetchPosts = useCallback(async () => {
    const res = await fetch('/api/blogs?published=false', {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const data = await res.json();
    setPosts(data.data || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const openNew = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setError('');
    setSuccess('');
    setMode('create');
  };

  const openEdit = (post: BlogPost) => {
    setEditing(post);
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      tags: post.tags.join(', '),
      published: post.published,
      coverImage: post.coverImage || '',
    });
    setError('');
    setSuccess('');
    setMode('edit');
  };

  const handleSave = async () => {
    if (!form.title || !form.content) {
      setError('Title and content are required');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      };
      const url = editing ? `/api/blogs/${editing.id}` : '/api/blogs';
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess(editing ? 'Post updated!' : 'Post created!');
      await fetchPosts();
      setTimeout(() => { setMode('list'); setSuccess(''); }, 1200);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post?')) return;
    await fetch(`/api/blogs/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    fetchPosts();
  };

  const togglePublish = async (post: BlogPost) => {
    await fetch(`/api/blogs/${post.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ published: !post.published }),
    });
    fetchPosts();
  };

  if (mode !== 'list') {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setMode('list')} className="text-[#505070] hover:text-[#00D9FF] transition-colors">
              ← Back
            </button>
            <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">
              {mode === 'create' ? 'New Blog Post' : 'Edit Post'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPreview(!preview)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                preview ? 'bg-[#00D9FF] text-[#0A0A0F]' : 'border border-[#1E1E35] text-[#A0A0C0] hover:border-[#2A2A50]'
              }`}
            >
              {preview ? 'Editor' : 'Preview'}
            </button>
            <button onClick={handleSave} disabled={saving} className="btn-primary text-sm disabled:opacity-60">
              {saving ? 'Saving...' : (mode === 'create' ? 'Publish Draft' : 'Save Changes')}
            </button>
          </div>
        </div>

        {error && <div className="mb-4 p-3 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-lg text-sm text-[#FF6B35]">{error}</div>}
        {success && <div className="mb-4 p-3 bg-[#00FF94]/10 border border-[#00FF94]/20 rounded-lg text-sm text-[#00FF94]">{success}</div>}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main editor */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">TITLE *</label>
              <input
                className="input-field text-xl font-display"
                placeholder="Post title..."
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">EXCERPT</label>
              <textarea
                className="input-field resize-none"
                rows={2}
                placeholder="Brief description..."
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-mono text-[#505070] mb-2">
                CONTENT * (Markdown supported)
              </label>
              {preview ? (
                <div className="card p-6 min-h-[400px] prose-dark overflow-auto">
                  {form.content ? (
                    <div dangerouslySetInnerHTML={{ __html: form.content.replace(/\n/g, '<br/>') }} />
                  ) : (
                    <p className="text-[#505070]">Nothing to preview yet...</p>
                  )}
                </div>
              ) : (
                <textarea
                  className="input-field resize-none font-mono text-sm leading-relaxed"
                  rows={20}
                  placeholder="Write your post content in Markdown..."
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                />
              )}
            </div>
          </div>

          {/* Sidebar options */}
          <div className="flex flex-col gap-4">
            <div className="card p-5">
              <h3 className="text-sm font-display font-600 text-[#F0F0FF] mb-4">Publishing</h3>
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  />
                  <div className={`w-10 h-5 rounded-full transition-colors ${form.published ? 'bg-[#00D9FF]' : 'bg-[#1A1A2E]'}`} />
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.published ? 'translate-x-5' : ''}`} />
                </div>
                <span className="text-sm text-[#A0A0C0]">
                  {form.published ? 'Published' : 'Draft'}
                </span>
              </label>
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-display font-600 text-[#F0F0FF] mb-4">Tags</h3>
              <input
                className="input-field text-sm"
                placeholder="React, Node.js, Tutorial"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
              />
              <p className="text-xs text-[#505070] mt-2">Comma-separated</p>
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-display font-600 text-[#F0F0FF] mb-4">Cover Image URL</h3>
              <input
                className="input-field text-sm"
                placeholder="https://..."
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
              />
            </div>

            <div className="card p-5 bg-[#1A1A2E]/30">
              <h3 className="text-xs font-mono text-[#505070] mb-3">MARKDOWN TIPS</h3>
              <div className="text-xs text-[#505070] space-y-1.5 font-mono">
                <div><span className="text-[#A0A0C0]"># H1</span>  ## H2  ### H3</div>
                <div><span className="text-[#A0A0C0]">**bold**</span>  *italic*</div>
                <div><span className="text-[#A0A0C0]">`code`</span>  ```block```</div>
                <div><span className="text-[#A0A0C0]">[text](url)</span></div>
                <div><span className="text-[#A0A0C0]">![alt](img)</span></div>
                <div><span className="text-[#A0A0C0]">- list item</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">Blog Posts</h1>
          <p className="text-[#505070] text-sm mt-1">{posts.length} posts total</p>
        </div>
        <button onClick={openNew} className="btn-primary text-sm">
          + New Post
        </button>
      </div>

      {loading ? (
        <div className="grid gap-3">
          {[1,2,3].map((i) => <div key={i} className="card h-20 shimmer" />)}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 card">
          <div className="text-5xl mb-4">✍️</div>
          <h3 className="font-display font-600 text-[#F0F0FF] mb-2">No blog posts yet</h3>
          <button onClick={openNew} className="btn-primary text-sm mt-4">Write your first post</button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <div key={post.id} className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                    post.published ? 'bg-[#00FF94]/10 text-[#00FF94] border border-[#00FF94]/20' : 'bg-[#505070]/20 text-[#505070] border border-[#505070]/20'
                  }`}>
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                  <span className="text-xs text-[#505070] font-mono">{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                  <span className="text-xs text-[#505070]">· {post.readTime} min read</span>
                </div>
                <h3 className="font-display font-600 text-[#F0F0FF] truncate">{post.title}</h3>
                <p className="text-sm text-[#505070] truncate mt-0.5">{post.excerpt}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => togglePublish(post)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-[#1E1E35] text-[#A0A0C0] hover:border-[#2A2A50] hover:text-[#F0F0FF] transition-all"
                >
                  {post.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  onClick={() => openEdit(post)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-[#00D9FF]/30 text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-[#FF6B35]/30 text-[#FF6B35] hover:bg-[#FF6B35]/10 transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
