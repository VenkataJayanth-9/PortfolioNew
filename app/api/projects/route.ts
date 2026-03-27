import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { readCollection, insertOne, writeCollection } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { Project } from '@/lib/types';
import { defaultProjects } from '@/lib/defaults';

function ensureProjects(): Project[] {
  const projects = readCollection<Project>('projects');
  if (projects.length === 0) {
    writeCollection('projects', defaultProjects);
    return defaultProjects;
  }
  return projects;
}

export async function GET() {
  try {
    const projects = ensureProjects();
    const sorted = [...projects].sort((a, b) => a.order - b.order);
    return NextResponse.json({ success: true, data: sorted });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { title, description, longDescription, techStack, liveUrl, githubUrl, image, featured } = body;

    if (!title || !description) {
      return NextResponse.json({ success: false, error: 'Title and description are required' }, { status: 400 });
    }

    const projects = ensureProjects();
    const maxOrder = projects.reduce((max, p) => Math.max(max, p.order), 0);

    const newProject: Project = {
      id: uuidv4(),
      title: title.trim(),
      description: description.trim(),
      longDescription: longDescription?.trim() || '',
      techStack: Array.isArray(techStack) ? techStack : [],
      liveUrl: liveUrl || '',
      githubUrl: githubUrl || '',
      image: image || '',
      featured: featured ?? false,
      order: maxOrder + 1,
      createdAt: new Date().toISOString(),
    };

    const saved = insertOne('projects', newProject);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create project' }, { status: 500 });
  }
}
