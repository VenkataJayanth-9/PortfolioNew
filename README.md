# Portfolio — Next.js 14 Full Stack

A dark-themed, fully responsive personal portfolio with a built-in blog system and admin dashboard. No external database needed — everything uses local JSON files.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.local.example .env.local
```
Edit `.env.local`:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-32-char-secret-here
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=YourSecurePassword123
JWT_SECRET=your-jwt-secret-here
```

### 3. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 🔐 Dashboard Access

Go to [http://localhost:3000/dashboard/login](http://localhost:3000/dashboard/login)

**Default credentials** (change in `.env.local`):
- Email: `admin@portfolio.com`
- Password: `Admin@123456`

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── api/                    # All backend API routes
│   │   ├── auth/login/         # Login/logout
│   │   ├── blogs/              # Blog CRUD
│   │   ├── projects/           # Projects CRUD
│   │   ├── achievements/       # Achievements CRUD
│   │   ├── gallery/            # Gallery management
│   │   ├── upload/             # Image upload
│   │   ├── contact/            # Contact form
│   │   ├── messages/           # Messages management
│   │   └── config/             # Site config
│   ├── blog/                   # Public blog pages
│   ├── dashboard/              # Admin dashboard
│   │   ├── blogs/              # Blog management
│   │   ├── projects/           # Project management
│   │   ├── achievements/       # Achievement management
│   │   ├── gallery/            # Image gallery & upload
│   │   ├── messages/           # Contact messages inbox
│   │   └── settings/           # Site config editor
│   └── page.tsx                # Main portfolio homepage
├── components/                 # React components
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── SkillsSection.tsx
│   ├── ProjectsSection.tsx
│   ├── AchievementsSection.tsx
│   ├── ExperienceSection.tsx
│   ├── GallerySection.tsx
│   ├── BlogSection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── lib/
│   ├── db.ts                   # File-based JSON database
│   ├── auth.ts                 # JWT authentication
│   ├── types.ts                # TypeScript types
│   └── defaults.ts             # Default seed data
├── data/                       # Auto-created JSON data files
└── public/
    └── uploads/                # Auto-created image uploads
```

---

## 🎨 Design

- **Color Palette**: Deep navy blacks (#0A0A0F) with cyan (#00D9FF), purple (#7B2FFF), and orange (#FF6B35) accents
- **Fonts**: Syne (display) + DM Sans (body) + JetBrains Mono (code)
- **Theme**: Dark, techy, refined — no gradients on white backgrounds

---

## ✨ Features

### Portfolio Sections
- **Hero** — Animated particle canvas, floating profile image, social links
- **Skills** — Tech stack grouped by category
- **Projects** — Filterable grid with featured flag, live/GitHub links
- **Achievements** — Awards, certifications, publications
- **Experience** — Timeline with current role indicator
- **Gallery** — Masonry grid with lightbox (only shown when images exist)
- **Blog** — Latest published articles with markdown rendering
- **Contact** — Form saved to inbox + social links

### Dashboard
- **Blog Editor** — Full Markdown editor with live preview, tags, publish/draft toggle
- **Projects Manager** — Add/edit/delete projects with tech stack
- **Achievements Manager** — CRUD for awards, certifications, publications
- **Gallery** — Drag-and-drop upload, caption support, delete
- **Messages Inbox** — Read contact form submissions, mark read/unread, reply via email
- **Settings** — Edit all profile info, bio, social links, skills, experience

### Backend
- JWT authentication via HTTP-only cookies + Authorization headers
- File-based JSON storage (no DB setup required)
- Image upload with validation (type, size)
- All API routes protected with `requireAuth` middleware

---

## 🌐 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import in Vercel
3. Set environment variables
4. Deploy

**Note**: The file-based JSON storage works locally. For production, use a cloud database (Vercel KV, PlanetScale, Supabase) or keep it on a VPS with persistent storage.

### VPS / Self-hosted
```bash
npm run build
npm start
```
Use Nginx as reverse proxy, set env vars, and ensure the `data/` and `public/uploads/` directories have write permissions.

---

## 📝 Customization

1. **Profile**: Dashboard → Settings → Profile tab
2. **Colors**: Edit CSS variables in `app/globals.css`
3. **Fonts**: Change Google Fonts import in `app/layout.tsx`
4. **Sections**: Edit/remove components in `app/page.tsx`
5. **Default data**: Edit `lib/defaults.ts`
