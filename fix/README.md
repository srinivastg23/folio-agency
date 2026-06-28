# Folio Agency 1.0

A complete React + Vite + Tailwind CSS website for Folio Agency, built from the Figma design.

## Stack
- **React 18** with React Router v6
- **Vite 5** as build tool
- **Tailwind CSS 3** for styling
- **Fully responsive** — mobile, tablet, desktop

## Pages
- `/` — Home (Hero, About, Services, Work, CTA, Jobs)
- `/work` — Work portfolio with category filter
- `/work/:slug` — Case Study detail pages
- `/services` — Services with process steps + stats
- `/jobs` — Job listings with expandable details
- `/contact` — Contact form

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Netlify

1. Push this repo to GitHub
2. Go to https://app.netlify.com → New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click Deploy

Or drag the `dist/` folder to https://app.netlify.com/drop after running `npm run build`.

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo at https://vercel.com/new

## Bug Fixes Applied
- Fixed broken `/img.png` → `/img-hero.png` image references in Home and Work pages
