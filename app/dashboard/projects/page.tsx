'use client';
import { useEffect, useState, useCallback } from 'react';
import { Project } from '@/lib/types';

const EMPTY_FORM = { title: '', description: '', longDescription: '', techStack: '', liveUrl: '', githubUrl: '', image: '', featured: false };

export default function DashboardProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const getToken = () => localStorage.getItem('admin_token') || '';

  const fetchProjects = useCallback(async () => {
    const res = await fetch('/api/projects');
    const data = await res.json();
    setProjects(data.data || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({ title: p.title, description: p.description, longDescription: p.longDescription || '', techStack: p.techStack.join(', '), liveUrl: p.liveUrl || '', githubUrl: p.githubUrl || '', image: p.image || '', featured: p.featured });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.description) { setError('Title and description required'); return; }
    setSaving(true); setError('');
    try {
      const payload = { ...form, techStack: form.techStack.split(',').map((t) => t.trim()).filter(Boolean) };
      const url = editing ? `/api/projects/${editing.id}` : '/api/projects';
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess(editing ? 'Updated!' : 'Created!');
      await fetchProjects();
      setTimeout(() => { setShowForm(false); setEditing(null); setForm(EMPTY_FORM); setSuccess(''); }, 1000);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${getToken()}` } });
    fetchProjects();
  };

  if (showForm) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => { setShowForm(false); setEditing(null); setForm(EMPTY_FORM); }} className="text-[#505070] hover:text-[#00D9FF] transition-colors">← Back</button>
            <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">{editing ? 'Edit Project' : 'New Project'}</h1>
          </div>
          <button onClick={handleSave} disabled={saving} className="btn-primary text-sm disabled:opacity-60">{saving ? 'Saving...' : 'Save'}</button>
        </div>
        {error && <div className="mb-4 p-3 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-lg text-sm text-[#FF6B35]">{error}</div>}
        {success && <div className="mb-4 p-3 bg-[#00FF94]/10 border border-[#00FF94]/20 rounded-lg text-sm text-[#00FF94]">{success}</div>}
        <div className="card p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">TITLE *</label>
              <input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="flex items-center gap-3 mt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-4 h-4" />
                <span className="text-sm text-[#A0A0C0]">Featured project</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">SHORT DESCRIPTION *</label>
            <input className="input-field" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">LONG DESCRIPTION</label>
            <textarea className="input-field resize-none" rows={4} value={form.longDescription} onChange={(e) => setForm({ ...form, longDescription: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">TECH STACK (comma-separated)</label>
            <input className="input-field" placeholder="React, Node.js, MongoDB" value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">LIVE URL</label>
              <input className="input-field" placeholder="https://..." value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">GITHUB URL</label>
              <input className="input-field" placeholder="https://github.com/..." value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">IMAGE URL</label>
            <input className="input-field" placeholder="https://... or /uploads/..." value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">Projects</h1>
          <p className="text-[#505070] text-sm mt-1">{projects.length} projects</p>
        </div>
        <button onClick={() => { setEditing(null); setForm(EMPTY_FORM); setShowForm(true); }} className="btn-primary text-sm">+ Add Project</button>
      </div>
      {loading ? (
        <div className="grid gap-3">{[1,2,3].map((i) => <div key={i} className="card h-24 shimmer" />)}</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16 card">
          <div className="text-5xl mb-4">⬡</div>
          <h3 className="font-display font-600 text-[#F0F0FF] mb-2">No projects yet</h3>
          <button onClick={() => setShowForm(true)} className="btn-primary text-sm mt-4">Add your first project</button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {projects.map((p) => (
            <div key={p.id} className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {p.featured && <span className="text-xs px-2 py-0.5 rounded-full font-mono bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/20">Featured</span>}
                </div>
                <h3 className="font-display font-600 text-[#F0F0FF] truncate">{p.title}</h3>
                <p className="text-sm text-[#505070] truncate mt-0.5">{p.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">{p.techStack.slice(0, 4).map((t) => <span key={t} className="tag text-xs">{t}</span>)}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => openEdit(p)} className="px-3 py-1.5 text-xs rounded-lg border border-[#00D9FF]/30 text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all">Edit</button>
                <button onClick={() => handleDelete(p.id)} className="px-3 py-1.5 text-xs rounded-lg border border-[#FF6B35]/30 text-[#FF6B35] hover:bg-[#FF6B35]/10 transition-all">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
