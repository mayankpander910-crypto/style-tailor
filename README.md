# Styles & Tailors — Bespoke Tailoring Homepage

A single-page, front-end-only homepage for **Styles & Tailors**, a bespoke tailoring house in Ahmedabad. Built with **React 19**, **Vite**, **Tailwind CSS v4**, **GSAP + ScrollTrigger** and **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build → http://localhost:4173
```

Requires Node 18+.

## What's inside

- **One homepage only** — no router, no backend, no API calls, no external links. All navigation scrolls to sections on the page.
- **Brand name as plain text** — no logo, emblem or icon anywhere.
- **All imagery, fonts and video are local** (no CDN requests at runtime).
- **Reduced-motion support** — `prefers-reduced-motion` disables GSAP choreography and Lenis smoothing.
- **Responsive** from 320px to 1920px+, verified with no horizontal overflow.

### Section order

Preloader → Header → Menu overlay → Hero → Intro (`#house`) → Atelier film → Values → Commissions (`#commissions`) → Disciplines (`#disciplines`) → Atelier gallery (`#atelier`) → Testimonials → Team (`#team`) → Enquire (`#enquire`) → Journal (`#journal`) → Press → FAQ → Footer

### Project structure

```
styles-and-tailors/
├─ index.html
├─ vite.config.js
├─ package.json
├─ public/
│  ├─ images/          # 45 optimized image pairs (.webp + .jpg fallback)
│  └─ video/           # atelier-film.mp4 (desktop) + atelier-film-720.mp4
├─ scripts/
│  └─ fetch-images.py  # dev-time script: downloads + crops source photography
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ assets/fonts/    # self-hosted Cormorant Garamond, EB Garamond, Instrument Sans
   ├─ components/
   │  ├─ layout/       # Header, MenuOverlay, Footer, Preloader
   │  ├─ sections/     # HeroMedia, Intro, AtelierFilm, Values, Commissions,
   │  │                # Disciplines, AtelierGallery, Testimonials, Team,
   │  │                # Contact, Journal, Press, Faq
   │  └─ ui/           # Picture, MaskWords, Title, ArrowLink, SectionLabel, Wordmark
   ├─ context/MotionContext.jsx
   ├─ hooks/           # useScene, useSplitTitles
   ├─ lib/             # gsap setup, splitLines
   ├─ data/content.js  # all copy, nav, cards, testimonials, FAQ in one place
   └─ styles/index.css # design tokens, type utilities, component utilities
```

### Design tokens (`src/styles/index.css`)

| Token | Value | Use |
|---|---|---|
| `--color-plum` | `#3e2a2e` | primary dark |
| `--color-pine` | `#374834` | values section |
| `--color-flame` | `#e5673f` | accents, buttons, team |
| `--color-ivory` | `#f8f7f4` | light surface |
| `--color-stone` | `#f1eee9` | alternate light surface |

Display type: **Cormorant Garamond** · Body: **EB Garamond** · Labels/UI: **Instrument Sans**.

### Motion

- `useScene(setup, { scope })` runs a scoped `gsap.context` once the preloader releases the page.
- `useSplitTitles()` splits every `[data-split]` heading into line masks and reveals it on scroll.
- `MaskWords` reveals paragraphs word-by-word (italic via `*asterisks*`).
- `AtelierFilm` pins the video stage and scrubs its scale while captions cross-fade.
- `Commissions` uses a pinned horizontal scroll on desktop; it becomes a vertical stack on small screens.
- `Picture` is lazy by default with WebP + JPEG fallback; hero image is eager/high priority.

## Credits

Photography sourced from Pexels (free licence) and processed with a warm grade by `scripts/fetch-images.py`. Video from Mixkit (free licence). Fonts via Fontsource (SIL OFL).
