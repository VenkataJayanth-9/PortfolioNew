'use client';
import { useRef, useEffect, useState } from 'react';
import { Achievement } from '@/lib/types';

const TYPE_ICONS: Record<string, string> = {
  award: '🏆',
  certification: '📜',
  publication: '📖',
  other: '✦',
};

const TYPE_COLORS: Record<string, string> = {
  award: 'from-[#FF6B35] to-[#FF3D7F]',
  certification: 'from-[#00D9FF] to-[#7B2FFF]',
  publication: 'from-[#00FF94] to-[#00D9FF]',
  other: 'from-[#7B2FFF] to-[#FF6B35]',
};

export default function AchievementsSection({ achievements }: { achievements: Achievement[] }) {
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
    <section id="achievements" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <div>
            <p className="text-xs font-mono text-[#00D9FF] mb-1 tracking-widest uppercase">04 / Achievements</p>
            <h2 className="text-3xl sm:text-4xl font-display font-700">Recognition</h2>
          </div>
          <div className="section-line" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <div
              key={item.id}
              className={`card p-6 card-glow group transition-all duration-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br ${TYPE_COLORS[item.type] || TYPE_COLORS.other} opacity-90 flex-shrink-0`}
                >
                  {item.icon || TYPE_ICONS[item.type] || TYPE_ICONS.other}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-mono text-[#505070]">{item.date}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#1A1A2E] text-[#A0A0C0] capitalize">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-display font-600 text-[#F0F0FF] leading-tight mb-1">{item.title}</h3>
                  <p className="text-xs text-[#00D9FF] mb-2">{item.organization}</p>
                  <p className="text-sm text-[#A0A0C0] leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {achievements.length === 0 && (
          <div className="text-center py-16 text-[#505070]">No achievements added yet.</div>
        )}
      </div>
    </section>
  );
}
