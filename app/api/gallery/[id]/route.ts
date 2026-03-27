import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { requireAuth } from '@/lib/auth';
import { deleteOne, findById } from '@/lib/db';
import { GalleryImage } from '@/lib/types';

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  try {
    const image = findById<GalleryImage>('gallery', params.id);
    if (!image) return NextResponse.json({ success: false, error: 'Image not found' }, { status: 404 });

    // Delete file from disk
    const filePath = path.join('./public', image.url);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    deleteOne('gallery', params.id);
    return NextResponse.json({ success: true, message: 'Image deleted' });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to delete image' }, { status: 500 });
  }
}
