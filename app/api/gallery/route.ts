import { NextRequest, NextResponse } from 'next/server';
import { readCollection } from '@/lib/db';
import { GalleryImage } from '@/lib/types';

export async function GET(req: NextRequest) {
  try {
    const images = readCollection<GalleryImage>('gallery');
    const sorted = [...images].sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
    return NextResponse.json({ success: true, data: sorted });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch gallery' }, { status: 500 });
  }
}
