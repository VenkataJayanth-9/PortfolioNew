import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import AchievementsSection from '@/components/AchievementsSection';
import ExperienceSection from '@/components/ExperienceSection';
import GallerySection from '@/components/GallerySection';
import BlogSection from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { defaultConfig, defaultProjects, defaultAchievements, defaultBlogPosts } from '@/lib/defaults';

async function getData() {
  try {
    const base = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const [configRes, projectsRes, achievementsRes, blogsRes, galleryRes] = await Promise.allSettled([
      fetch(`${base}/api/config`, { cache: 'no-store' }),
      fetch(`${base}/api/projects`, { cache: 'no-store' }),
      fetch(`${base}/api/achievements`, { cache: 'no-store' }),
      fetch(`${base}/api/blogs?published=true`, { cache: 'no-store' }),
      fetch(`${base}/api/gallery`, { cache: 'no-store' }),
    ]);

    const config =
      configRes.status === 'fulfilled' && configRes.value.ok
        ? (await configRes.value.json()).data
        : defaultConfig;

    const projects =
      projectsRes.status === 'fulfilled' && projectsRes.value.ok
        ? (await projectsRes.value.json()).data
        : defaultProjects;

    const achievements =
      achievementsRes.status === 'fulfilled' && achievementsRes.value.ok
        ? (await achievementsRes.value.json()).data
        : defaultAchievements;

    const blogs =
      blogsRes.status === 'fulfilled' && blogsRes.value.ok
        ? (await blogsRes.value.json()).data
        : defaultBlogPosts;

    const gallery =
      galleryRes.status === 'fulfilled' && galleryRes.value.ok
        ? (await galleryRes.value.json()).data
        : [];

    return { config, projects, achievements, blogs, gallery };
  } catch {
    return {
      config: defaultConfig,
      projects: defaultProjects,
      achievements: defaultAchievements,
      blogs: defaultBlogPosts,
      gallery: [],
    };
  }
}

export default async function Home() {
  const { config, projects, achievements, blogs, gallery } = await getData();

  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection config={config} />
      <SkillsSection config={config} />
      <ProjectsSection projects={projects} />
      <AchievementsSection achievements={achievements} />
      <ExperienceSection config={config} />
      <GallerySection images={gallery} />
      <BlogSection posts={blogs} />
      <ContactSection config={config} />
      <Footer config={config} />
    </main>
  );
}
