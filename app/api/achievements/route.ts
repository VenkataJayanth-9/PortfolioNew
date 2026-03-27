import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { readCollection, insertOne, writeCollection } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { Achievement } from '@/lib/types';
import { defaultAchievements } from '@/lib/defaults';

function ensureAchievements(): Achievement[] {
  const items = readCollection<Achievement>('achievements');
  if (items.length === 0) {
    writeCollection('achievements', defaultAchievements);
    return defaultAchievements;
  }
  return items;
}

export async function GET() {
  try {
    const achievements = ensureAchievements();
    const sorted = [...achievements].sort((a, b) => b.date.localeCompare(a.date));
    return NextResponse.json({ success: true, data: sorted });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch achievements' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    const { title, organization, date, description, type } = body;

    if (!title || !organization || !date) {
      return NextResponse.json({ success: false, error: 'Title, organization and date are required' }, { status: 400 });
    }

    const newItem: Achievement = {
      id: uuidv4(),
      title: title.trim(),
      organization: organization.trim(),
      date,
      description: description?.trim() || '',
      icon: body.icon || '',
      type: type || 'other',
    };

    const saved = insertOne('achievements', newItem);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create achievement' }, { status: 500 });
  }
}
