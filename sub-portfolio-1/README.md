# Abhinay Mhatre — Portfolio

Personal portfolio website for **Abhinay Mhatre** (Full-Stack Developer, UI/UX & AI), built with React, Vite, GSAP, Lenis, and SCSS.

## Tech Stack

- **Framework & Routing:** React 19, Vite 8, React Router DOM 7
- **Animations & Smooth Scroll:** GSAP (ScrollTrigger), Lenis, SplitType
- **Styling & Icons:** SCSS (`src/style.scss`), Tailwind CSS v4, RemixIcon, Lucide React
- **Forms & Email:** React Hook Form, EmailJS (`@emailjs/browser`)

## Pages & Routes

| Route | Page | Description |
| --- | --- | --- |
| `/` | `HomePage` | Hero with infinite marquee & exclusion blend mode, interactive `ImageTrail` intro, featured projects, experience/resume card, and pinned footer reveal |
| `/work` | `WorkPage` | All projects showcase |
| `/projects` & `/projects/:name` | `ProjectsPage` | Detailed project case studies with sticky brief, live preview stage, mobile mockup, and next-project navigation |
| `/about` | `AboutPage` | Background, process overview, and experience |
| `/contacts` | `ContactsPage` | Direct contact form powered by EmailJS |
| `/start-project` | `StartProjectPage` | Multi-step project inquiry flow |

## Key Features

- **Light / Dark Theme:** Persistent theme switching via `ThemeContext`
- **Custom Cursor:** Exclusion-blend cursor with hover expansion (`CustomCursor`)
- **Page Transitions & Scroll Animations:** Custom route transitions (`TransitionContext`) and GSAP ScrollTrigger timelines
- **Interactive Image Trail:** Hover-triggered image trail in the home intro section (`ImageTrail` + `imageTrailImages` in `src/data/portfolioData.js`)
- **SEO & Metadata:** Per-route document titles/meta tags (`RouteMeta`), `public/robots.txt`, and `public/sitemap.xml`

## Projects Note

> [!NOTE]
> - **Real Projects:** **Auren** (AI Web App Builder & Cloud IDE) and **Cove** (Full-Stack AI Chat & RAG Assistant) are real, built projects.
> - **Demo Projects:** **Formula Vintage** and **Sprey Zest** are demo/concept projects included in `src/data/portfolioData.js` for UI/layout showcase purposes and are not real client projects.

## Project Structure

```text
├── public/
│   ├── images/              # Project screenshots and profile portraits
│   ├── Abhinay_Mhatre_Resume.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/          # Navbar, Footer, CustomCursor, ImageTrail, PillButton, AnimatedButton, RouteMeta
│   ├── context/             # ThemeContext, TransitionContext
│   ├── data/                # portfolioData.js (projectsData, experienceData, imageTrailImages)
│   ├── pages/               # HomePage, WorkPage, ProjectsPage, AboutPage, ContactsPage, StartProjectPage
│   ├── App.jsx
│   └── style.scss
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root for EmailJS (used on `/contacts` and `/start-project`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_TO_NAME=Abhinay
VITE_EMAILJS_TO_EMAIL=your_email@example.com
```

### 3. Run locally

```bash
npm run dev
```

### 4. Build & Lint

```bash
npm run build
npm run lint
npm run preview
```
