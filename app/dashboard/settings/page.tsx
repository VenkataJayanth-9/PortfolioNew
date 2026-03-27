'use client';
import { useEffect, useState, useCallback } from 'react';
import { SiteConfig } from '@/lib/types';
import { defaultConfig } from '@/lib/defaults';

export default function DashboardSettingsPage() {
  const [config, setConfig] = useState<SiteConfig>(defaultConfig);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState<'profile' | 'skills' | 'experience' | 'social'>('profile');

  const getToken = () => localStorage.getItem('admin_token') || '';

  const fetchConfig = useCallback(async () => {
    const res = await fetch('/api/config');
    const data = await res.json();
    if (data.data) setConfig(data.data);
  }, []);

  useEffect(() => { fetchConfig(); }, [fetchConfig]);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess('Settings saved!');
      setTimeout(() => setSuccess(''), 2000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const tabs = ['profile', 'social', 'skills', 'experience'] as const;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">Settings</h1>
          <p className="text-[#505070] text-sm mt-1">Manage your portfolio content and profile</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary text-sm disabled:opacity-60">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {error && <div className="mb-4 p-3 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-lg text-sm text-[#FF6B35]">{error}</div>}
      {success && <div className="mb-4 p-3 bg-[#00FF94]/10 border border-[#00FF94]/20 rounded-lg text-sm text-[#00FF94]">{success}</div>}

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-display font-500 capitalize whitespace-nowrap transition-all ${
              activeTab === tab
                ? 'bg-[#00D9FF] text-[#0A0A0F]'
                : 'border border-[#1E1E35] text-[#A0A0C0] hover:border-[#2A2A50] hover:text-[#F0F0FF]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="card p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">DISPLAY NAME</label>
              <input className="input-field" value={config.name} onChange={(e) => setConfig({ ...config, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">TITLE / ROLE</label>
              <input className="input-field" value={config.title} onChange={(e) => setConfig({ ...config, title: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">SHORT BIO (shown in hero)</label>
            <input className="input-field" value={config.shortBio} onChange={(e) => setConfig({ ...config, shortBio: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">FULL BIO</label>
            <textarea className="input-field resize-none" rows={5} value={config.bio} onChange={(e) => setConfig({ ...config, bio: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">TAGLINE</label>
            <input className="input-field" value={config.tagline} onChange={(e) => setConfig({ ...config, tagline: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">EMAIL</label>
              <input className="input-field" type="email" value={config.email} onChange={(e) => setConfig({ ...config, email: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#505070] mb-2">RESUME URL</label>
              <input className="input-field" placeholder="/resume.pdf" value={config.resumeUrl || ''} onChange={(e) => setConfig({ ...config, resumeUrl: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">PROFILE IMAGE URL</label>
            <input className="input-field" placeholder="https://... or /uploads/..." value={config.profileImage || ''} onChange={(e) => setConfig({ ...config, profileImage: e.target.value })} />
            <p className="text-xs text-[#505070] mt-1">Upload an image via the Gallery section, then paste the URL here</p>
          </div>
        </div>
      )}

      {/* Social Tab */}
      {activeTab === 'social' && (
        <div className="card p-6 flex flex-col gap-5">
          {[
            { key: 'github', label: 'GITHUB URL', placeholder: 'https://github.com/username' },
            { key: 'linkedin', label: 'LINKEDIN URL', placeholder: 'https://linkedin.com/in/username' },
            { key: 'twitter', label: 'TWITTER/X URL', placeholder: 'https://twitter.com/username' },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-mono text-[#505070] mb-2">{label}</label>
              <input
                className="input-field"
                placeholder={placeholder}
                value={(config as Record<string, string>)[key] || ''}
                onChange={(e) => setConfig({ ...config, [key]: e.target.value })}
              />
            </div>
          ))}
        </div>
      )}

      {/* Skills Tab */}
      {activeTab === 'skills' && (
        <div className="flex flex-col gap-4">
          {config.skills.map((group, gi) => (
            <div key={gi} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <input
                  className="input-field text-sm font-display font-600 max-w-xs"
                  value={group.category}
                  onChange={(e) => {
                    const updated = [...config.skills];
                    updated[gi] = { ...updated[gi], category: e.target.value };
                    setConfig({ ...config, skills: updated });
                  }}
                />
                <button
                  onClick={() => {
                    const updated = config.skills.filter((_, i) => i !== gi);
                    setConfig({ ...config, skills: updated });
                  }}
                  className="text-xs text-[#FF6B35] hover:text-[#FF5020] transition-colors ml-3"
                >
                  Remove
                </button>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#505070] mb-2">SKILLS (comma-separated)</label>
                <input
                  className="input-field text-sm"
                  value={group.items.join(', ')}
                  onChange={(e) => {
                    const updated = [...config.skills];
                    updated[gi] = { ...updated[gi], items: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) };
                    setConfig({ ...config, skills: updated });
                  }}
                />
              </div>
            </div>
          ))}
          <button
            onClick={() => setConfig({ ...config, skills: [...config.skills, { category: 'New Category', items: [] }] })}
            className="btn-secondary text-sm"
          >
            + Add Category
          </button>
        </div>
      )}

      {/* Experience Tab */}
      {activeTab === 'experience' && (
        <div className="flex flex-col gap-4">
          {config.experience.map((exp, ei) => (
            <div key={exp.id} className="card p-5">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-display font-600 text-[#F0F0FF]">Experience #{ei + 1}</h3>
                <button
                  onClick={() => {
                    const updated = config.experience.filter((_, i) => i !== ei);
                    setConfig({ ...config, experience: updated });
                  }}
                  className="text-xs text-[#FF6B35] hover:text-[#FF5020]"
                >
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#505070] mb-2">COMPANY</label>
                  <input className="input-field text-sm" value={exp.company} onChange={(e) => {
                    const u = [...config.experience]; u[ei] = { ...u[ei], company: e.target.value };
                    setConfig({ ...config, experience: u });
                  }} />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#505070] mb-2">ROLE</label>
                  <input className="input-field text-sm" value={exp.role} onChange={(e) => {
                    const u = [...config.experience]; u[ei] = { ...u[ei], role: e.target.value };
                    setConfig({ ...config, experience: u });
                  }} />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#505070] mb-2">DURATION</label>
                  <input className="input-field text-sm" placeholder="2022 – Present" value={exp.duration} onChange={(e) => {
                    const u = [...config.experience]; u[ei] = { ...u[ei], duration: e.target.value };
                    setConfig({ ...config, experience: u });
                  }} />
                </div>
                <div className="flex items-center gap-3 mt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={exp.current} onChange={(e) => {
                      const u = [...config.experience]; u[ei] = { ...u[ei], current: e.target.checked };
                      setConfig({ ...config, experience: u });
                    }} className="w-4 h-4 rounded" />
                    <span className="text-sm text-[#A0A0C0]">Current position</span>
                  </label>
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-xs font-mono text-[#505070] mb-2">DESCRIPTION</label>
                <textarea className="input-field resize-none text-sm" rows={3} value={exp.description} onChange={(e) => {
                  const u = [...config.experience]; u[ei] = { ...u[ei], description: e.target.value };
                  setConfig({ ...config, experience: u });
                }} />
              </div>
            </div>
          ))}
          <button
            onClick={() => setConfig({
              ...config,
              experience: [
                ...config.experience,
                { id: Date.now().toString(), company: '', role: '', duration: '', description: '', current: false }
              ]
            })}
            className="btn-secondary text-sm"
          >
            + Add Experience
          </button>
        </div>
      )}
    </div>
  );
}
