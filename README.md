# Vikash — Developer portfolio

The site uses React, TypeScript and Vite. Edit the project records and profile in `src/data/portfolio.ts`. The homepage and project archive live in `src/App.tsx`.

## Local development

Run `npm ci` and `npm run dev`. Run `npm run typecheck`, `npm run lint` and `npm run build` before publishing. Use `npm start` to preview the built site.

## Deployment

Publish `dist/` as a static SPA. Send requests for missing paths to `index.html` so direct links to `/projects` and `/projects/:slug` work. About, skills, education, achievements, experience and contact have independent routes. The contact form opens the visitor’s email app with a draft.

## Portrait

The homepage uses the original JPEG at `public/images/vikash.jpeg`. The portrait crop and edge fade are defined in `src/app/globals.css` and `src/assets/portrait-blend.svg`.

## Project media

The gallery uses repository assets from [IncidentDesk](https://github.com/vikash-io/incident-desk1/tree/main/docs/screenshots), [Goofy product photos](https://github.com/vikash-io/itzu) and [Goofy eye previews](https://github.com/gokulraj381/goofy). The static TwinCare preview in `public/twincare.html` renders the idle state of the [report upload component](https://github.com/vikash-io/twin-care/blob/1cec6ca3148ebdb086ba92a2805398760f961a02/frontend/src/pages/MedicalReportsPage.tsx) with file selection disabled. The other project covers are illustrations. Dashboard values visible in the original screenshots are examples.
