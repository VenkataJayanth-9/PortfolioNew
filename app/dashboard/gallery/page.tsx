'use client';
import { useEffect, useState, useCallback, useRef } from 'react';
import Image from 'next/image';
import { GalleryImage } from '@/lib/types';

export default function DashboardGalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [caption, setCaption] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const getToken = () => localStorage.getItem('admin_token') || '';

  const fetchImages = useCallback(async () => {
    const res = await fetch('/api/gallery', { headers: { Authorization: `Bearer ${getToken()}` } });
    const data = await res.json();
    setImages(data.data || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchImages(); }, [fetchImages]);

  const uploadFile = async (file: File) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setError('Invalid file type. Use JPEG, PNG, WebP, or GIF.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Max 10MB.');
      return;
    }
    setUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('caption', caption);
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${getToken()}` },
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess('Image uploaded!');
      setCaption('');
      fetchImages();
      setTimeout(() => setSuccess(''), 2000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this image?')) return;
    await fetch(`/api/gallery/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    fetchImages();
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">Gallery</h1>
        <p className="text-[#505070] text-sm mt-1">{images.length} images uploaded</p>
      </div>

      {/* Upload area */}
      <div className="card p-6 mb-6">
        <h2 className="text-sm font-display font-600 text-[#F0F0FF] mb-4">Upload Image</h2>

        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <input
            className="input-field flex-1"
            placeholder="Caption (optional)"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
            dragOver
              ? 'border-[#00D9FF] bg-[#00D9FF]/5'
              : 'border-[#1E1E35] hover:border-[#2A2A50] hover:bg-[#1A1A2E]/30'
          }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <svg className="animate-spin w-8 h-8 text-[#00D9FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              <span className="text-sm text-[#A0A0C0]">Uploading...</span>
            </div>
          ) : (
            <>
              <div className="text-4xl mb-3 text-[#505070]">⊡</div>
              <p className="text-[#A0A0C0] text-sm mb-1">Drop image here or click to browse</p>
              <p className="text-xs text-[#505070]">JPEG, PNG, WebP, GIF · Max 10MB</p>
            </>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />

        {error && <div className="mt-3 text-sm text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-lg px-4 py-2">{error}</div>}
        {success && <div className="mt-3 text-sm text-[#00FF94] bg-[#00FF94]/10 border border-[#00FF94]/20 rounded-lg px-4 py-2">{success}</div>}
      </div>

      {/* Images grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map((i) => <div key={i} className="aspect-square rounded-xl shimmer" />)}
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-16 card">
          <div className="text-5xl mb-4">🖼️</div>
          <h3 className="font-display font-600 text-[#F0F0FF] mb-2">No images yet</h3>
          <p className="text-[#505070] text-sm">Upload your first image above</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="group relative rounded-xl overflow-hidden border border-[#1E1E35] hover:border-[#2A2A50] transition-all">
              <div className="relative aspect-square bg-[#12121F]">
                <Image src={img.url} alt={img.caption || img.originalName} fill className="object-cover" />
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-3">
                {img.caption && <p className="text-white text-xs text-center line-clamp-2">{img.caption}</p>}
                <button
                  onClick={() => handleDelete(img.id)}
                  className="px-3 py-1.5 bg-[#FF6B35] text-white text-xs rounded-lg hover:bg-[#FF5020] transition-colors"
                >
                  Delete
                </button>
              </div>
              {img.caption && (
                <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5 bg-black/50 text-white text-xs truncate">
                  {img.caption}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
