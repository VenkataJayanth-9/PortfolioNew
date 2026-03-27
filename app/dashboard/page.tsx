'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Stats {
  blogs: number;
  projects: number;
  achievements: number;
  gallery: number;
  messages: number;
  unreadMessages: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) return;

    const headers = { Authorization: `Bearer ${token}` };

    Promise.allSettled([
      fetch('/api/blogs?published=false', { headers }).then((r) => r.json()),
      fetch('/api/projects', { headers }).then((r) => r.json()),
      fetch('/api/achievements', { headers }).then((r) => r.json()),
      fetch('/api/gallery', { headers }).then((r) => r.json()),
      fetch('/api/contact', { headers }).then((r) => r.json()),
    ]).then(([blogs, projects, achievements, gallery, messages]) => {
      const blogsData = blogs.status === 'fulfilled' ? blogs.value.data || [] : [];
      const projectsData = projects.status === 'fulfilled' ? projects.value.data || [] : [];
      const achievementsData = achievements.status === 'fulfilled' ? achievements.value.data || [] : [];
      const galleryData = gallery.status === 'fulfilled' ? gallery.value.data || [] : [];
      const messagesData = messages.status === 'fulfilled' ? messages.value.data || [] : [];

      setStats({
        blogs: blogsData.length,
        projects: projectsData.length,
        achievements: achievementsData.length,
        gallery: galleryData.length,
        messages: messagesData.length,
        unreadMessages: messagesData.filter((m: { read: boolean }) => !m.read).length,
      });
      setLoading(false);
    });
  }, []);

  const cards = [
    { label: 'Blog Posts', value: stats?.blogs, href: '/dashboard/blogs', icon: '✍', color: 'from-[#00D9FF] to-[#7B2FFF]' },
    { label: 'Projects', value: stats?.projects, href: '/dashboard/projects', icon: '⬡', color: 'from-[#7B2FFF] to-[#FF6B35]' },
    { label: 'Achievements', value: stats?.achievements, href: '/dashboard/achievements', icon: '★', color: 'from-[#FF6B35] to-[#FF3D7F]' },
    { label: 'Gallery Images', value: stats?.gallery, href: '/dashboard/gallery', icon: '⊡', color: 'from-[#00FF94] to-[#00D9FF]' },
    { label: 'Messages', value: stats?.messages, href: '/dashboard/messages', icon: '✉', color: 'from-[#FF3D7F] to-[#7B2FFF]', badge: stats?.unreadMessages },
  ];

  const quickActions = [
    { href: '/dashboard/blogs?new=1', label: 'New Blog Post', icon: '✍' },
    { href: '/dashboard/projects?new=1', label: 'Add Project', icon: '⬡' },
    { href: '/dashboard/gallery', label: 'Upload Image', icon: '⊡' },
    { href: '/dashboard/settings', label: 'Edit Profile', icon: '⚙' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-700 text-[#F0F0FF]">Overview</h1>
        <p className="text-[#505070] text-sm mt-1">Welcome back! Here's what's happening with your portfolio.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map((card, i) => (
          <Link
            key={i}
            href={card.href}
            className="card p-5 card-glow group hover:border-[#2A2A50] relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${card.color} opacity-5 rounded-bl-full`} />
            <div className={`text-xl mb-2 w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br ${card.color} text-[#0A0A0F] text-sm`}>
              {card.icon}
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-display font-700 text-[#F0F0FF]">
                {loading ? '—' : (card.value ?? 0)}
              </span>
              {card.badge !== undefined && card.badge > 0 && (
                <span className="mb-1 px-1.5 py-0.5 rounded-md bg-[#FF3D7F]/20 text-[#FF3D7F] text-xs font-mono">
                  {card.badge} new
                </span>
              )}
            </div>
            <div className="text-xs text-[#505070] mt-1">{card.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="text-sm font-mono text-[#505070] mb-4 uppercase tracking-widest">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex items-center gap-3 p-4 card hover:border-[#00D9FF]/30 hover:bg-[#00D9FF]/5 group transition-all"
            >
              <span className="text-lg text-[#505070] group-hover:text-[#00D9FF] transition-colors">{action.icon}</span>
              <span className="text-sm text-[#A0A0C0] group-hover:text-[#F0F0FF] transition-colors">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="card p-6 bg-gradient-to-br from-[#00D9FF]/5 to-[#7B2FFF]/5 border-[#00D9FF]/10">
        <h3 className="font-display font-600 text-[#F0F0FF] mb-2">Getting Started</h3>
        <ul className="text-sm text-[#A0A0C0] space-y-2">
          <li>• Go to <Link href="/dashboard/settings" className="text-[#00D9FF] hover:underline">Settings</Link> to update your name, bio, and social links</li>
          <li>• Add your projects in the <Link href="/dashboard/projects" className="text-[#00D9FF] hover:underline">Projects</Link> section</li>
          <li>• Write and publish blog posts from the <Link href="/dashboard/blogs" className="text-[#00D9FF] hover:underline">Blog</Link> dashboard</li>
          <li>• Upload photos to your gallery via <Link href="/dashboard/gallery" className="text-[#00D9FF] hover:underline">Gallery</Link></li>
          <li>• Change admin credentials in your <code className="text-[#00D9FF] bg-[#1A1A2E] px-1 rounded">.env.local</code> file</li>
        </ul>
      </div>
    </div>
  );
}
