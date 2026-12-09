# Shehzal Ijaz — Developer Portfolio

Personal developer portfolio for **Shehzal Ijaz** (*Senior Full Stack Web Developer | AI-Native Engineer | Team Lead*), built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript 5**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, and **Three.js / React Three Fiber**.

---

## Technology Stack

- **Framework:** Next.js `16.4.6` (App Router)
- **Language:** TypeScript `5+` (`strict` mode)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Animations & Scroll Choreography:** Framer Motion, GSAP (`ScrollTrigger`), Lenis-synced scroll physics
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Icons:** Lucide React & custom brand glyphs
- **SEO & Metadata:** Next.js `MetadataRoute` (`sitemap.ts`, `robots.ts`, `manifest.ts`) & Schema.org JSON-LD

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── documents/
│   │   ├── Shehzal-Ijaz-CV.pdf
│   │   ├── shehzal-ijaz-cv-page-1.jpg
│   │   └── internships/          # Original offer letters & high-res previews
│   ├── images/
│   │   ├── projects/             # 2K project covers & full-page captures
│   │   ├── dorld-logo.png
│   │   ├── shehzal-ijaz.jpg
│   │   └── shehzal-ijaz.png
│   └── videos/
│       └── projects/             # Interactive hover walkthrough videos (.webm)
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Fonts, SEO metadata, theme & motion providers
│   │   ├── page.tsx              # Main portfolio composition
│   │   ├── globals.css           # Theme tokens & responsive styling
│   │   ├── manifest.ts           # Web app manifest
│   │   ├── robots.ts             # Crawler directives
│   │   └── sitemap.ts            # XML sitemap generator
│   ├── components/
│   │   ├── 3d/                   # Three.js interactive scenes
│   │   ├── common/               # Cursor, scroll rail, motion primitives, icons
│   │   ├── layout/               # Floating navbar & halftone wordmark footer
│   │   ├── providers/            # Theme & shared portrait bridge providers
│   │   ├── sections/             # Hero, About, Skills, Services, Projects,
│   │   │                         # Experience, Internships, Education, Resume, Contact
│   │   ├── seo/                  # StructuredData (JSON-LD)
│   │   └── ui/                   # AnimeNavBar, PurposeButton, Elias hero, 3D stack deck
│   ├── data/
│   │   └── portfolio.ts          # Verified portfolio data, projects, offers & CV metadata
│   ├── hooks/                    # Performance tier, media query, scroll position
│   ├── lib/                      # Classname & helper utilities
│   └── types/                    # TypeScript domain definitions
├── .env.example                  # Optional site URL template
├── .gitignore
├── netlify.toml                  # Netlify Next.js runtime & cache configuration
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

## Local Setup & Commands

### Prerequisites

- **Node.js `20+`** (recommended `v20` LTS or `v22`)
- **npm** (comes with Node.js)

### 1. Install Dependencies

```bash
npm ci
```

*(Or `npm install` when updating dependencies.)*

### 2. Optional Environment Configuration

Copy `.env.example` to `.env.local` if you want to override the default canonical site URL locally:

```bash
cp .env.example .env.local
```

Available variables:
- `NEXT_PUBLIC_SITE_URL` — Public URL used for canonical links, OpenGraph tags, `sitemap.xml`, `robots.txt`, and Schema.org JSON-LD (defaults to `https://shehzalijaz.dev`).
- `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — Formspree submission URL for `Shehzal Portfolio Contact Form` (defaults to `https://formspree.io/f/mgayoeew`).

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Lint & Production Build

```bash
npm run lint
npm run build
npm run start
```

---

## Deploying via GitHub & Netlify

1. **Push to GitHub:**
   - Initialize Git (if not already initialized), stage all tracked project files (`node_modules`, `.next`, `.netlify`, and `.env*` are ignored via `.gitignore`), and push to a GitHub repository.
2. **Import into Netlify:**
   - In Netlify, choose **Add new site -> Import an existing project -> GitHub** and select the repository.
   - Netlify reads `netlify.toml` automatically:
     - **Build command:** `npm run build`
     - **Publish directory:** `.next`
     - **Node version:** `20`
     - **Plugin:** `@netlify/plugin-nextjs` (Netlify Next.js Runtime)
3. **Set Production Environment Variables on Netlify:**
   - Add `NEXT_PUBLIC_SITE_URL` in **Site configuration -> Environment variables** with your live Netlify domain or custom domain (for accurate canonical tags, OpenGraph metadata, and `sitemap.xml`).
   - Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` set to `https://formspree.io/f/mgayoeew` (the contact form also falls back cleanly to this endpoint).
