'use client';
import { useRef, useEffect, useState } from 'react';
import { SiteConfig } from '@/lib/types';

export default function ExperienceSection({ config }: { config: SiteConfig }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0F0F1A]">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <div>
            <p className="text-xs font-mono text-[#00D9FF] mb-1 tracking-widest uppercase">05 / Experience</p>
            <h2 className="text-3xl sm:text-4xl font-display font-700">Work History</h2>
          </div>
          <div className="section-line" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D9FF] via-[#7B2FFF] to-transparent hidden sm:block" />

          <div className="flex flex-col gap-8">
            {config.experience.map((exp, i) => (
              <div
                key={exp.id}
                className={`relative flex gap-8 transition-all duration-500 ${
                  visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center">
                  <div
                    className={`w-3 h-3 rounded-full border-2 mt-1.5 flex-shrink-0 ${
                      exp.current
                        ? 'bg-[#00D9FF] border-[#00D9FF] shadow-[0_0_12px_rgba(0,217,255,0.6)]'
                        : 'bg-[#0A0A0F] border-[#2A2A50]'
                    }`}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 card p-6 card-glow">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-600 text-lg text-[#F0F0FF]">{exp.role}</h3>
                      <p className="text-[#00D9FF] text-sm mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#00FF94]/10 text-[#00FF94] border border-[#00FF94]/20">
                          Current
                        </span>
                      )}
                      <span className="text-xs font-mono text-[#505070]">{exp.duration}</span>
                    </div>
                  </div>
                  <p className="text-[#A0A0C0] text-sm leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
