import { NextRequest, NextResponse } from 'next/server';
import { updateOne, deleteOne } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { Achievement } from '@/lib/types';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const updated = updateOne<Achievement>('achievements', params.id, body);
    if (!updated) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: updated });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  const deleted = deleteOne('achievements', params.id);
  if (!deleted) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  return NextResponse.json({ success: true, message: 'Achievement deleted' });
}
