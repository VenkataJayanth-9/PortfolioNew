import { NextRequest, NextResponse } from 'next/server';
import { updateOne, deleteOne } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { ContactMessage } from '@/lib/types';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const updated = updateOne<ContactMessage>('messages', params.id, body);
    if (!updated) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: updated });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to update message' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  const deleted = deleteOne('messages', params.id);
  if (!deleted) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  return NextResponse.json({ success: true, message: 'Message deleted' });
}
