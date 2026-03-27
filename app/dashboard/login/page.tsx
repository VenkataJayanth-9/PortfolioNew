'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      // Store token in localStorage for client-side API calls
      localStorage.setItem('admin_token', data.token);
      router.push('/dashboard');
      router.refresh();
    } catch (err: unknown) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <main className="min-h-screen bg-[#0A0A0F] grid-bg flex items-center justify-center px-4">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#7B2FFF]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#7B2FFF] items-center justify-center text-2xl font-display font-800 text-[#0A0A0F] mb-4">
            P
          </div>
          <h1 className="text-3xl font-display font-700 text-[#F0F0FF]">Dashboard Login</h1>
          <p className="text-[#505070] text-sm mt-2">Sign in to manage your portfolio</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-5">
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">EMAIL</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="admin@portfolio.com"
              className="input-field"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#505070] mb-2">PASSWORD</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="input-field"
              autoComplete="current-password"
            />
          </div>

          {status === 'error' && (
            <div className="text-sm text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {status === 'loading' ? (
              <>
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Signing in...
              </>
            ) : 'Sign In'}
          </button>

          <p className="text-center text-xs text-[#505070] mt-2">
            Default: admin@portfolio.com / Admin@123456
          </p>
        </form>

        <p className="text-center mt-6">
          <a href="/" className="text-sm text-[#505070] hover:text-[#00D9FF] transition-colors">
            ← Back to portfolio
          </a>
        </p>
      </div>
    </main>
  );
}
