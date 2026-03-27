'use client';
import { useEffect, useState, useCallback } from 'react';
import { Achievement } from '@/lib/types';

const EMPTY_FORM = { title: '', organization: '', date: '', description: '', type: 'award', icon: '' };

export default function DashboardAchievementsPage() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Achievement | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const getToken = () => localStorage.getItem('admin_token') || '';

  const fetchItems = useCallback(async () => {
    const res = await fetch('/api/achievements');
    const data = await res.json();
    setItems(data.data || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const openEdit = (item: Achievement) => {
    setEditing(item);
    setForm({ title: item.title, organization: item.organization, date: item.date, description: item.description, type: item.type, icon: item.icon || '' });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.organization || !form.date) { setError('Title, organization and date required'); return; }
    setSaving(true); setError('');
    try {
      const url = editing ? `/api/achievements/${editing.id}` : '/api/achievements';
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess(editing ? 'Updated!' : 'Created!');
      await fetchItems();
      setTimeout(() => { setShowForm(false); setEditing(null); setForm(EMPTY_FORM); setSuccess(''); }, 1000);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this achievement?')) return;
    await fetch(`/api/achievements/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${getToken()}` } });
    fetchItems();
  };

  if (showForm) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => { setShowForm(false); setEditing(null); setForm(EMPTY_FORM); }} className="text-[#505070] hover:text-[#00D9FF] transition-colors">← Back</button>
            <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">{editing ? 'Edit Achievement' : 'New Achievement'}</h1>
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
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">ORGANIZATION *</label>
              <input className="input-field" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">DATE *</label>
              <input className="input-field" placeholder="2024" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">TYPE</label>
              <select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="award">Award</option>
                <option value="certification">Certification</option>
                <option value="publication">Publication</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">DESCRIPTION</label>
            <textarea className="input-field resize-none" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">ICON (emoji)</label>
            <input className="input-field" placeholder="🏆" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">Achievements</h1>
          <p className="text-[#505070] text-sm mt-1">{items.length} achievements</p>
        </div>
        <button onClick={() => { setEditing(null); setForm(EMPTY_FORM); setShowForm(true); }} className="btn-primary text-sm">+ Add Achievement</button>
      </div>
      {loading ? (
        <div className="grid gap-3">{[1,2,3].map((i) => <div key={i} className="card h-24 shimmer" />)}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 card">
          <div className="text-5xl mb-4">🏆</div>
          <h3 className="font-display font-600 text-[#F0F0FF] mb-2">No achievements yet</h3>
          <button onClick={() => setShowForm(true)} className="btn-primary text-sm mt-4">Add your first achievement</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <div key={item.id} className="card p-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="text-2xl flex-shrink-0">{item.icon || '★'}</div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-mono text-[#505070]">{item.date}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#1A1A2E] text-[#A0A0C0] capitalize">{item.type}</span>
                  </div>
                  <h3 className="font-display font-600 text-[#F0F0FF] text-sm truncate">{item.title}</h3>
                  <p className="text-xs text-[#00D9FF]">{item.organization}</p>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => openEdit(item)} className="px-2 py-1 text-xs rounded-lg border border-[#00D9FF]/30 text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all">Edit</button>
                <button onClick={() => handleDelete(item.id)} className="px-2 py-1 text-xs rounded-lg border border-[#FF6B35]/30 text-[#FF6B35] hover:bg-[#FF6B35]/10 transition-all">Del</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
