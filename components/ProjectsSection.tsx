'use client';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { Project } from '@/lib/types';

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const displayed = filter === 'featured' ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0F0F1A]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono text-[#00D9FF] mb-1 tracking-widest uppercase">03 / Projects</p>
            <h2 className="text-3xl sm:text-4xl font-display font-700">Selected Work</h2>
          </div>
          <div className="flex gap-2">
            {(['all', 'featured'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-display font-500 transition-all ${
                  filter === f
                    ? 'bg-[#00D9FF] text-[#0A0A0F]'
                    : 'text-[#A0A0C0] border border-[#1E1E35] hover:border-[#2A2A50] hover:text-[#F0F0FF]'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((project, i) => (
            <div
              key={project.id}
              className={`card card-glow overflow-hidden group transition-all duration-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Project image */}
              <div className="relative h-48 bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1A] overflow-hidden">
                {project.image ? (
                  <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl font-display font-800 text-[#1A1A2E] select-none group-hover:text-[#1E1E35] transition-colors">
                      {project.title.charAt(0)}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/5 to-[#7B2FFF]/5 group-hover:from-[#00D9FF]/10 group-hover:to-[#7B2FFF]/10 transition-colors" />
                  </div>
                )}
                {project.featured && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-[#00D9FF]/10 border border-[#00D9FF]/30 rounded-md text-[#00D9FF] text-xs font-mono">
                    Featured
                  </div>
                )}
              </div>

              {/* Project info */}
              <div className="p-6">
                <h3 className="font-display font-600 text-lg text-[#F0F0FF] mb-2">{project.title}</h3>
                <p className="text-[#A0A0C0] text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag text-xs">{tech}</span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="tag text-xs">+{project.techStack.length - 4}</span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-[#1E1E35]">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#A0A0C0] hover:text-[#F0F0FF] transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#00D9FF] hover:text-[#F0F0FF] transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                      </svg>
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {displayed.length === 0 && (
          <div className="text-center py-16 text-[#505070]">No projects found.</div>
        )}
      </div>
    </section>
  );
}
