# Pallavi C — Portfolio

A modern, animated developer portfolio for **Pallavi C** — Full-Stack Developer & ML Practitioner from Bangalore.

Built with **Next.js 15**, **Tailwind CSS v4**, and **Framer Motion v12**.

---

## Features

- Animated hero with rotating role titles and floating code card
- Skills section with staggered tag entrance animations
- Expandable project cards with smooth accordion detail panel
- Experience timeline with animated draw-in rail
- Live GitHub stats (repos, stars, followers) with skeleton loading
- **AI chatbot** powered by Groq (Llama 3.1) — answers questions about Pallavi
- **Command palette** (`Ctrl+K`) with fuzzy search across all sections
- Resume PDF download button
- Page intro loader with spinning ring + progress bar
- Animated count-up numbers on all stat cards
- Scroll progress bar with indigo glow
- Floating particle canvas background
- Fully responsive — mobile, tablet, desktop

---

## Tech Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v12 |
| Smooth scroll | Lenis |
| AI Chatbot | Groq API via `@ai-sdk/groq` |

---

## Getting Started

### Prerequisites

- **Node.js 20 or later** — [download](https://nodejs.org)
- **npm** (included with Node)

### 1. Clone the repo

```bash
# Clone into a folder named "pallavi"
git clone https://github.com/YOUR_USERNAME/pallavi-portfolio.git pallavi
cd pallavi
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in:

```env
# Required — AI chatbot (free at console.groq.com)
GROQ_API_KEY=gsk_...

# Optional — raises GitHub API limit from 60 to 5000 req/hr
# Create at github.com/settings/tokens (no scopes needed)
GITHUB_TOKEN=ghp_...
```

### 4. Add the resume PDF

Place the resume file at:

```
public/Pallavi_Resume.pdf
```

The "Download CV" button and navbar Resume link both point to this file.

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
pallavi/
├── public/
│   └── Pallavi_Resume.pdf        ← Add the actual PDF here
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts     ← AI chatbot API (Groq)
│   │   │   └── github/route.ts   ← GitHub live stats API
│   │   ├── globals.css           ← Global styles & component classes
│   │   ├── layout.tsx
│   │   └── page.tsx              ← Root page — assembles all sections
│   ├── components/
│   │   ├── PageLoader.tsx        ← Intro loading screen
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── CommandPalette.tsx    ← Ctrl+K command palette
│   │   ├── ChatWidget.tsx        ← AI chatbot widget
│   │   ├── GitHubStats.tsx       ← Live GitHub stats
│   │   ├── CountUp.tsx           ← Animated number counters
│   │   ├── AnimatedBackground.tsx
│   │   └── ScrollIndicator.tsx
│   └── utils/
│       └── constants.ts          ← ALL portfolio content lives here
├── .env.example                  ← Copy → .env.local and fill in keys
└── package.json
```

---

## Updating Content

All portfolio data is in **`src/utils/constants.ts`** — edit the arrays:

| Export | What to change |
|---|---|
| `PROJECTS` | Project title, description, tech stack, links |
| `SKILLS` | Skill names and categories |
| `EXPERIENCES` | Job titles, companies, dates, achievements |
| `EDUCATION` | Degrees, institutions, GPA |
| `CERTIFICATIONS` | Cert name, issuer, date |

Name, email, and social links are hardcoded in components — search for `pallavichourad` across the codebase to find and replace them all.

---

## Deploying to Vercel

### Step 1 — Push to GitHub

Go to [github.com/new](https://github.com/new), create a repo named `pallavi-portfolio`, then:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/pallavi-portfolio.git
git push -u origin master
```

### Step 2 — Import to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Click **Import** next to `pallavi-portfolio`
3. Under **Environment Variables**, add:
   - `GROQ_API_KEY` = your Groq key
   - `GITHUB_TOKEN` = your GitHub token (optional)
4. Click **Deploy**

Your portfolio will be live at `https://pallavi-portfolio.vercel.app`

> To use a custom domain, go to your Vercel project → **Settings → Domains**.

---

## Available Scripts

```bash
npm run dev       # Start dev server (http://localhost:3000)
npm run build     # Build for production
npm run start     # Run production build locally
npm run lint      # Run ESLint
```

---

## License

MIT — free to use, fork, and adapt.
