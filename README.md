# portfolio-boilerplate

A personal portfolio/blog starter — built with Vite, React, TypeScript, React Router, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Structure

- `src/pages/Home.tsx` — landing page (hero, intro, featured project, latest posts)
- `src/pages/About.tsx` — bio, experience timeline, skills
- `src/pages/Blog.tsx` — blog index
- `src/pages/BlogPost.tsx` — individual post view (`/blog/:slug`)
- `src/data/posts.ts` — post content — **edit this to add/change posts**
- `src/components/Nav.tsx` / `Footer.tsx` — shared layout
- `src/index.css` — global styles / theme (see `:root` variables for colors)
- `public/images/`, `public/logos/` — placeholder photos/logos, swap for your own

## Placeholder content

Everything marked `[PLACEHOLDER]` — copy, links, and images — is a stand-in.
Search the codebase for `PLACEHOLDER` to find every spot that needs your real
content before you ship this.

## Build

```bash
npm run build
npm run preview   # preview the production build locally
```

Output goes to `dist/`.

## Deploying

Easiest options: [Vercel](https://vercel.com) or [Netlify](https://netlify.com) —
both auto-detect Vite, build with `npm run build`, and let you point a custom
domain at the deployment via DNS.

If you'd rather self-host, `npm run start` runs `vite preview`, which is
suitable for running behind a process manager (e.g. pm2) with nginx (or
similar) reverse-proxying to it.
