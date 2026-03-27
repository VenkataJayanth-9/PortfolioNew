'use client';
import { useRef, useEffect, useState } from 'react';
import { SiteConfig } from '@/lib/types';

export default function SkillsSection({ config }: { config: SiteConfig }) {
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
    <section id="skills" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <div>
            <p className="text-xs font-mono text-[#00D9FF] mb-1 tracking-widest uppercase">02 / Skills</p>
            <h2 className="text-3xl sm:text-4xl font-display font-700">Tech Stack</h2>
          </div>
          <div className="section-line" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {config.skills.map((group, i) => (
            <div
              key={group.category}
              className={`card p-6 card-glow transition-all duration-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-[#00D9FF] to-[#7B2FFF]" />
                <h3 className="font-display font-600 text-[#F0F0FF]">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bio section */}
        <div
          className={`mt-12 card p-8 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <h3 className="text-xl font-display font-600 mb-3 text-[#F0F0FF]">About Me</h3>
              <div className="text-[#A0A0C0] leading-relaxed whitespace-pre-line">{config.bio}</div>
            </div>
            <div className="flex-shrink-0 lg:w-64 flex flex-col gap-4">
              <div className="p-4 bg-[#0F0F1A] rounded-xl border border-[#1E1E35]">
                <div className="text-xs font-mono text-[#505070] mb-1">LOCATION</div>
                <div className="text-[#F0F0FF] font-medium">Remote Worldwide</div>
              </div>
              <div className="p-4 bg-[#0F0F1A] rounded-xl border border-[#1E1E35]">
                <div className="text-xs font-mono text-[#505070] mb-1">EMAIL</div>
                <a href={`mailto:${config.email}`} className="text-[#00D9FF] text-sm break-all hover:underline">
                  {config.email}
                </a>
              </div>
              <div className="p-4 bg-[#0F0F1A] rounded-xl border border-[#1E1E35]">
                <div className="text-xs font-mono text-[#505070] mb-1">STATUS</div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00FF94] animate-pulse" />
                  <span className="text-[#00FF94] text-sm">Available for hire</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
