'use client';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { GalleryImage } from '@/lib/types';

export default function GallerySection({ images }: { images: GalleryImage[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  if (images.length === 0) return null;

  return (
    <section id="gallery" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <div>
            <p className="text-xs font-mono text-[#00D9FF] mb-1 tracking-widest uppercase">06 / Gallery</p>
            <h2 className="text-3xl sm:text-4xl font-display font-700">Photos</h2>
          </div>
          <div className="section-line" />
        </div>

        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <div
              key={img.id}
              onClick={() => setLightbox(img)}
              className={`break-inside-avoid cursor-pointer rounded-xl overflow-hidden border border-[#1E1E35] hover:border-[#00D9FF]/40 transition-all duration-500 group ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="relative aspect-square">
                <Image
                  src={img.url}
                  alt={img.caption || img.originalName}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {img.caption && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <p className="text-white text-xs">{img.caption}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1A1A2E] flex items-center justify-center text-[#F0F0FF] hover:bg-[#2A2A50] transition-colors"
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
          <div className="relative max-w-4xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full" style={{ maxHeight: '80vh' }}>
              <Image
                src={lightbox.url}
                alt={lightbox.caption || lightbox.originalName}
                width={1200}
                height={800}
                className="rounded-xl object-contain max-h-[80vh] w-full"
              />
            </div>
            {lightbox.caption && (
              <p className="text-center text-[#A0A0C0] mt-3 text-sm">{lightbox.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
