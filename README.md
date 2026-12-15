# Vikash — Personal Portfolio

**THE FUTURE IS BUILT, NOT IMAGINED.**

Personal portfolio website for **Vikash** — AI Developer, Software Engineer, and Technology Builder from Coimbatore, India.

## Architecture & Stack

- **UI**: React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **3D WebGL**: Three.js procedural installations per route (`Home`, `About`, `Projects`, `Skills`, `Contact`)
- **Build & Serve**: Zero-dependency synchronous TypeScript-to-ESM static compiler (`scripts/build-static.mjs`) outputting to `dist/`

## Routes

- `/` — Home (Editorial Hero + Kinetic Architectural Monolith 3D centerpiece)
- `/about` — Story, KPRIET academic background, and Strata Prism 3D scene
- `/projects` — Work Archive & featured case studies
- `/projects/incidentdesk` — IncidentDesk case study
- `/projects/datadrifters` — DataDrifters case study
- `/projects/itzu` — itzu / Goofy by Bloop rotatable 3D hardware presentation
- `/projects/sovereign-ai` — Sovereign AI case study
- `/projects/twincare` — TwinCare case study
- `/projects/aura` — Aura case study
- `/projects/kickback` — KickBack case study
- `/skills` — Interactive 3D Technology Ecosystem & capability disciplines
- `/experience` — Reflex Labs & Roots internships
- `/achievements` — Hackathon placements & participation
- `/education` — KPR Institute of Engineering and Technology (B.E. CSE, 2029)
- `/contact` — Collaboration form & verified channels

## Local Development

```bash
npm install
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

- **Vercel**: Preconfigured via `vercel.json` (`npm run build` → `dist/` with SPA rewrites).
- **Netlify**: Preconfigured via `netlify.toml` (`npm run build` → `dist/` with SPA redirects).
- **Static / Cloudflare Pages / GitHub Pages**: Set build command to `npm run build` and publish directory to `dist` (`404.html` included for SPA fallback).
