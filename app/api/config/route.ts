import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { requireAuth } from '@/lib/auth';
import { SiteConfig } from '@/lib/types';
import { defaultConfig } from '@/lib/defaults';

const DATA_DIR = process.env.DATA_DIR || './data';

function getConfig(): SiteConfig {
  const filePath = path.join(DATA_DIR, 'config.json');
  if (!fs.existsSync(filePath)) {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(defaultConfig, null, 2));
    return defaultConfig;
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return defaultConfig;
  }
}

function saveConfig(config: SiteConfig): void {
  const filePath = path.join(DATA_DIR, 'config.json');
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(config, null, 2));
}

export async function GET() {
  try {
    const config = getConfig();
    return NextResponse.json({ success: true, data: config });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch config' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const { authenticated } = requireAuth(req);
  if (!authenticated) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const current = getConfig();
    const updated: SiteConfig = { ...current, ...body };
    saveConfig(updated);
    return NextResponse.json({ success: true, data: updated });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to update config' }, { status: 500 });
  }
}
