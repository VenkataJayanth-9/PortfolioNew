import fs from 'fs';
import path from 'path';
import { defaultConfig, defaultProjects, defaultAchievements, defaultBlogPosts } from './defaults';

const DATA_DIR = process.env.DATA_DIR || './data';

function seed() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const collections: Record<string, unknown> = {
    config: defaultConfig,
    projects: defaultProjects,
    achievements: defaultAchievements,
    blogs: defaultBlogPosts,
    gallery: [],
    messages: [],
  };

  for (const [name, data] of Object.entries(collections)) {
    const filePath = path.join(DATA_DIR, `${name}.json`);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      console.log(`✓ Seeded ${name}`);
    } else {
      console.log(`→ ${name} already exists, skipping`);
    }
  }

  const uploadsDir = './public/uploads';
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log('✓ Created uploads directory');
  }
}

seed();
