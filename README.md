# DDP Portal — Homepage (Next.js)

A rebuilt homepage for the Department of Defence Production portal
(ddpmod.gov.in), built to the BRD: Next.js (App Router) + TypeScript +
Tailwind CSS, no dark/light theming, WCAG 2.1 AA-oriented markup, and a
custom-animated hero carousel.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

> Note: the first `npm run build`/`dev` needs an internet connection once,
> to download the Inter and Noto Sans fonts via `next/font/google`.

## What's included

- `src/app/layout.tsx` — root layout, fonts, metadata
- `src/app/page.tsx` — homepage composition
- `src/components/` — Header (mega-menu nav), Hero Carousel, Announcements
  ticker, About, Key Offerings, News (What's New / Recent Documents),
  Personas, Links & DPSU partners, Footer
- `src/lib/data.ts` — all homepage copy/content in one place, so it's easy
  to edit without touching component code
- `src/app/globals.css` — design tokens (navy/gold palette, no dark mode)

## Design notes

- Palette: Navy `#003087` / Gold `#C8960C` / White, per the BRD — fixed,
  no theming toggle.
- Typography: Inter (UI/body) + Noto Sans (multilingual fallback), per
  UX4G defaults.
- Signature motif: a gold chevron rule (`.chevron-rule` in globals.css)
  used as a section divider, echoing rank/insignia stripes rather than a
  generic gradient.
- Hero carousel: crossfade + subtle Ken Burns zoom, autoplay every 6.5s,
  pauses on hover/focus, has visible progress bars, arrow + dot controls,
  and a play/pause toggle. Respects `prefers-reduced-motion`.
- Images are real official/press photography sourced from Wikimedia
  Commons (Indian Navy, HAL Tejas, Republic Day parade) — swap the URLs
  in `src/lib/data.ts` for the ministry's own photography whenever
  available.

## Next steps (not built yet, per your scope)

Only the homepage was built. Header nav links currently point to `#`
placeholders — wire these up once inner pages exist. Redux Toolkit,
next-intl (Hindi), and the remaining site sections are ready to layer in
next.
