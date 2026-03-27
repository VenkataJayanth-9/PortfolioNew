'use client';
import { useRef, useEffect, useState } from 'react';
import { SiteConfig } from '@/lib/types';

export default function ContactSection({ config }: { config: SiteConfig }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send');
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <div>
            <p className="text-xs font-mono text-[#00D9FF] mb-1 tracking-widest uppercase">08 / Contact</p>
            <h2 className="text-3xl sm:text-4xl font-display font-700">Get In Touch</h2>
          </div>
          <div className="section-line" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left */}
          <div
            className={`transition-all duration-500 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <p className="text-[#A0A0C0] leading-relaxed mb-8 text-lg">
              Have a project in mind, or just want to chat about tech? I'd love to hear from you.
              My inbox is always open.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${config.email}`}
                className="flex items-center gap-4 p-4 card hover:border-[#00D9FF]/30 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#00D9FF]/10 flex items-center justify-center text-[#00D9FF] group-hover:bg-[#00D9FF]/20 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-[#505070] font-mono">EMAIL</div>
                  <div className="text-[#F0F0FF] text-sm">{config.email}</div>
                </div>
              </a>

              {config.linkedin && (
                <a
                  href={config.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 card hover:border-[#00D9FF]/30 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#7B2FFF]/10 flex items-center justify-center text-[#7B2FFF] group-hover:bg-[#7B2FFF]/20 transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-[#505070] font-mono">LINKEDIN</div>
                    <div className="text-[#F0F0FF] text-sm">Connect with me</div>
                  </div>
                </a>
              )}

              {config.github && (
                <a
                  href={config.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 card hover:border-[#00D9FF]/30 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F0F0FF]/5 flex items-center justify-center text-[#F0F0FF] group-hover:bg-[#F0F0FF]/10 transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-[#505070] font-mono">GITHUB</div>
                    <div className="text-[#F0F0FF] text-sm">Check my repos</div>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Form */}
          <div
            className={`transition-all duration-500 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            {status === 'success' ? (
              <div className="card p-8 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#00FF94]/10 border border-[#00FF94]/30 flex items-center justify-center text-3xl">
                  ✓
                </div>
                <h3 className="font-display font-600 text-xl text-[#F0F0FF]">Message Sent!</h3>
                <p className="text-[#A0A0C0]">Thanks for reaching out. I'll get back to you soon.</p>
                <button onClick={() => setStatus('idle')} className="btn-secondary text-sm">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-6 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#505070] mb-1.5">NAME *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#505070] mb-1.5">EMAIL *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#505070] mb-1.5">SUBJECT</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Project inquiry"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#505070] mb-1.5">MESSAGE *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    className="input-field resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="text-sm text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-lg px-4 py-3">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
