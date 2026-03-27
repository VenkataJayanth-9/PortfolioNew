export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
  readTime: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  featured: boolean;
  order: number;
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  icon?: string;
  type: 'award' | 'certification' | 'publication' | 'other';
}

export interface GalleryImage {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  caption?: string;
  uploadedAt: string;
  size: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  shortBio: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  skills: SkillGroup[];
  experience: Experience[];
  resumeUrl?: string;
  profileImage?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  current: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
