'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: '⊞' },
  { href: '/dashboard/blogs', label: 'Blog Posts', icon: '✍' },
  { href: '/dashboard/projects', label: 'Projects', icon: '⬡' },
  { href: '/dashboard/achievements', label: 'Achievements', icon: '★' },
  { href: '/dashboard/gallery', label: 'Gallery', icon: '⊡' },
  { href: '/dashboard/messages', label: 'Messages', icon: '✉' },
  { href: '/dashboard/settings', label: 'Settings', icon: '⚙' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Redirect to login if no token
  useEffect(() => {
    if (pathname === '/dashboard/login') return;
    const token = localStorage.getItem('admin_token');
    if (!token) {
      router.push('/dashboard/login');
    }
  }, [pathname, router]);

  if (pathname === '/dashboard/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch('/api/auth/login', { method: 'DELETE' });
    localStorage.removeItem('admin_token');
    router.push('/dashboard/login');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex">
      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#0F0F1A] border-r border-[#1E1E35] z-30 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-[#1E1E35]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#7B2FFF] flex items-center justify-center font-display font-bold text-sm text-[#0A0A0F]">
            P
          </div>
          <div>
            <div className="font-display font-600 text-[#F0F0FF] text-sm">Dashboard</div>
            <div className="text-xs text-[#505070] font-mono">Admin Panel</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="text-xs font-mono text-[#505070] px-3 mb-3 uppercase tracking-widest">Menu</div>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/20'
                    : 'text-[#A0A0C0] hover:bg-[#1A1A2E] hover:text-[#F0F0FF]'
                }`}
              >
                <span className="text-base w-5 text-center">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-[#1E1E35]">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#A0A0C0] hover:bg-[#1A1A2E] hover:text-[#F0F0FF] transition-all mb-1"
          >
            <span className="w-5 text-center">⊕</span>
            View Portfolio
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#A0A0C0] hover:bg-[#FF6B35]/10 hover:text-[#FF6B35] transition-all"
          >
            <span className="w-5 text-center">⊗</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-[#0A0A0F]/80 backdrop-blur-xl border-b border-[#1E1E35] px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-[#1A1A2E] transition-colors"
          >
            <span className="w-5 h-0.5 bg-[#F0F0FF]" />
            <span className="w-5 h-0.5 bg-[#F0F0FF]" />
            <span className="w-5 h-0.5 bg-[#F0F0FF]" />
          </button>
          <div className="text-sm text-[#505070] font-mono hidden sm:block">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00FF94] animate-pulse" />
            <span className="text-xs font-mono text-[#505070]">Admin</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
