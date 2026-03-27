import { SiteConfig, Project, Achievement, BlogPost } from './types';
import { v4 as uuidv4 } from 'uuid';

export const defaultConfig: SiteConfig = {
  name: 'Your Name',
  title: 'Full Stack Developer',
  tagline: 'Building digital experiences that matter',
  bio: `I'm a passionate full-stack developer with 5+ years of experience crafting elegant solutions to complex problems. I specialize in React, Node.js, and cloud architecture, with a deep love for clean code and intuitive user experiences.

When I'm not coding, I'm exploring new technologies, contributing to open source, or writing about software craftsmanship on my blog.`,
  shortBio: 'Full Stack Developer | Open Source Enthusiast | Tech Writer',
  email: 'hello@yourdomain.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  twitter: 'https://twitter.com/yourusername',
  resumeUrl: '/resume.pdf',
  profileImage: '',
  skills: [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      category: 'DevOps & Cloud',
      items: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
    },
    {
      category: 'Tools',
      items: ['Git', 'Figma', 'VS Code', 'Postman', 'Linux'],
    },
  ],
  experience: [
    {
      id: uuidv4(),
      company: 'Tech Corp',
      role: 'Senior Full Stack Developer',
      duration: '2022 – Present',
      description:
        'Led development of microservices architecture serving 1M+ users. Reduced API latency by 60% through caching strategies.',
      current: true,
    },
    {
      id: uuidv4(),
      company: 'StartupXYZ',
      role: 'Full Stack Developer',
      duration: '2020 – 2022',
      description:
        'Built the entire frontend from scratch using React and TypeScript. Implemented real-time features using WebSockets.',
      current: false,
    },
  ],
};

export const defaultProjects: Project[] = [
  {
    id: uuidv4(),
    title: 'CloudDash',
    description: 'Real-time cloud infrastructure monitoring dashboard',
    longDescription:
      'A comprehensive monitoring solution that aggregates data from multiple cloud providers into a unified dashboard with alerting and anomaly detection.',
    techStack: ['React', 'Node.js', 'WebSocket', 'PostgreSQL', 'AWS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/clouddash',
    image: '',
    featured: true,
    order: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'OpenAPI Studio',
    description: 'Visual API design and testing platform',
    longDescription:
      'Drag-and-drop API builder with automatic documentation generation, testing suite, and mock server capabilities.',
    techStack: ['Next.js', 'TypeScript', 'GraphQL', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/api-studio',
    image: '',
    featured: true,
    order: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'DevFlow CLI',
    description: 'Developer productivity CLI toolkit',
    longDescription:
      'A powerful command-line tool that automates repetitive development tasks, manages project templates, and integrates with popular services.',
    techStack: ['Node.js', 'Commander.js', 'SQLite', 'Shell'],
    githubUrl: 'https://github.com/example/devflow-cli',
    image: '',
    featured: false,
    order: 3,
    createdAt: new Date().toISOString(),
  },
];

export const defaultAchievements: Achievement[] = [
  {
    id: uuidv4(),
    title: 'AWS Certified Solutions Architect',
    organization: 'Amazon Web Services',
    date: '2023',
    description: 'Professional level certification for AWS cloud architecture',
    type: 'certification',
  },
  {
    id: uuidv4(),
    title: 'Best Developer Tool – Hackathon',
    organization: 'TechCrunch Disrupt 2023',
    date: '2023',
    description: 'Won first place for building an AI-powered code review tool in 48 hours.',
    type: 'award',
  },
  {
    id: uuidv4(),
    title: 'Open Source Contributor of the Year',
    organization: 'GitHub',
    date: '2022',
    description:
      'Recognized for significant contributions to 10+ open source projects with 2000+ GitHub stars.',
    type: 'award',
  },
];

export const defaultBlogPosts: BlogPost[] = [
  {
    id: uuidv4(),
    title: 'Building Scalable APIs with Node.js and Redis',
    slug: 'building-scalable-apis-nodejs-redis',
    excerpt:
      'Learn how to dramatically improve your API performance using Redis caching strategies and connection pooling.',
    content: `# Building Scalable APIs with Node.js and Redis

When your application starts receiving thousands of requests per second, your database becomes the bottleneck. Redis can solve this.

## Why Redis?

Redis is an in-memory data structure store that operates at sub-millisecond latency. For read-heavy operations, it's unbeatable.

## Implementation

Here's a simple caching middleware:

\`\`\`javascript
const cache = (duration) => async (req, res, next) => {
  const key = req.originalUrl;
  const cached = await redis.get(key);
  
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  res.sendResponse = res.json;
  res.json = (body) => {
    redis.setEx(key, duration, JSON.stringify(body));
    res.sendResponse(body);
  };
  
  next();
};
\`\`\`

## Results

After implementing this pattern, our API response times dropped from 200ms to 8ms — a 96% improvement.

## Conclusion

Redis caching is one of the highest ROI optimizations you can make to any web application. Start with your most frequently accessed endpoints.`,
    tags: ['Node.js', 'Redis', 'Performance', 'Backend'],
    published: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    readTime: 5,
  },
];
