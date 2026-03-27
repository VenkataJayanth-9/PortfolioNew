import { NextRequest, NextResponse } from 'next/server';
import { updateOne, deleteOne } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { Project } from '@/lib/types';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const updated = updateOne<Project>('projects', params.id, body);
    if (!updated) return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: updated });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  const deleted = deleteOne('projects', params.id);
  if (!deleted) return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
  return NextResponse.json({ success: true, message: 'Project deleted' });
}
