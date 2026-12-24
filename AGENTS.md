# AGENTS.md

Guidance for AI coding agents working in this repository. (Human-facing docs: `README.md`. Machine-readable site summary served to web-crawling agents: `public/llms.txt`.)

## What this is

The source for **stevenhan.net** - Steven X. Han's landing page. It is not a portfolio:
visitors see his name, Email and LinkedIn, and nothing else. The page is half black, half
white, and the edge follows the pointer. Four small tools are hidden as black text on the
black side, for people to find. There is no backend and no client-side router.

## Stack

- **Vite** + **TypeScript**. No UI framework - the page is authored directly in `index.html`.
- Vanilla CSS in `src/styles.css`.
- One small script, `src/main.ts`, moves the edge. The name and contact links work with
  JavaScript disabled; the hidden links need it.
- Font: Overpass, self-hosted in `src/fonts/` (SIL Open Font License).
- Analytics: Google Analytics + Microsoft Clarity (snippets in `index.html`), plus
  Vercel Web Analytics (`inject()` in `src/main.ts`).

## Layout

```
index.html            # the entire page: content + meta/OG/JSON-LD + analytics
src/main.ts           # moves the black/white edge
src/styles.css        # all styles
public/               # copied verbatim to the site root at build time
  llms.txt            # machine-readable profile for LLMs/agents
  robots.txt          # welcomes crawlers; points to sitemap + llms.txt
  sitemap.xml
  site.webmanifest
  favicon.svg, favicon.ico, icon-192.png, icon-512.png, apple-touch-icon.png, og-image.png
vercel.json           # Vercel build/output + caching & security headers
```

## Commands

- `npm install` - install dependencies.
- `npm run dev` - local dev server.
- `npm run build` - type-check (`tsc --noEmit`) then build to `dist/`.
- `npm run preview` - preview the production build.

## Conventions

- **Content lives in `index.html`.** Keep it there (not injected by JS) so crawlers and
  AI agents see it without executing scripts.
- **Keep it minimal.** No visible copy beyond the name and the two contact links, and do not
  make the tools prominent. They must stay reachable by mouse, touch and keyboard.
- Respect `prefers-reduced-motion` in `src/main.ts`.
- **Pure black and white only.** `#000` and `#fff`, no accent colour and no greys.
- The resting edge is set twice: `REST` in `src/main.ts` and `scaleX()` on `.white` in
  `src/styles.css`. Keep them in step.
- **Never use em dashes or en dashes** in content; use a normal hyphen.
- Keep the two structured-data blocks in `index.html` (Person + ItemList) and
  `public/llms.txt` in sync with the visible content.
- **Hosted on Vercel.** Every push to `main` auto-deploys (Vite preset via `vercel.json`);
  there is no build/deploy branch to manage.
