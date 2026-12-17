# Porting the GoRealty site to Next.js + Tailwind

The finished static site lives one folder up (`../index.html`, `../apartments.html`, `../cinq-by-raghava.html` ...,
styles in `../assets/css/`, behaviour in `../assets/js/`). It is served at **http://localhost:5188** (old site, for comparison).
This Next.js app is served by `npm run dev` at **http://localhost:3000** (already running — do not start another one,
and do not run `next build` while others work: the machine has about 1 GB of free memory).

**Goal: the new pages look and behave exactly like the old ones** (the client picked every design from options, pixel by pixel).
Same text, same images, same spacing, same animations, same breakpoints. Not a redesign.

## Stack and versions
- Next.js 16.5 (App Router, JavaScript, `cacheComponents` on). **Read `node_modules/next/dist/docs/` before using an API you are unsure of** — this version differs from older ones.
- Tailwind CSS 4 (CSS-first config in `app/globals.css`, no tailwind.config.js).
- React 19. `gsap` and `lenis` from npm (do not load the old `assets/js/gsap.min.js` etc.).

## Rules
1. **Style with Tailwind utility classes in the JSX.** Use the design tokens below, arbitrary values (`text-[25px]`, `shadow-[0_30px_60px_-44px_rgba(12,22,40,.55)]`) where needed, `before:`/`after:` for pseudo-elements, `max-[860px]:` style variants for the old media queries.
2. Only where utilities cannot reasonably say it (keyframes, styles for markup you do not render yourself such as an SVG string or a third-party widget, very long selector chains) write CSS in **your area file**: `app/styles/home.css`, `listing.css`, `about.css` or `project.css`. These are imported into the Tailwind build, so `@utility`, `@keyframes`, `@theme` and `@apply` work there. Do not edit another area's file. Ask the lead before changing `app/globals.css` or shared components.
3. **Never put two classes that set the same property on one element** (e.g. `px-4 px-6`, or two `[--x:..]`): Tailwind's output order decides which wins. Choose one in JS instead (`${open ? 'opacity-100' : 'opacity-0'}`). Variants (`hover:`, `max-[..]:`) are fine.
4. State that the old code toggled with classes (`.open`, `.on`, `.scr`) becomes React state; old `document.querySelector` code becomes components, refs and effects.
5. Server Components by default; `'use client'` only for parts that need state, effects or browser APIs. Data helpers that both sides use go in `lib/` (not in a `'use client'` file).
6. Images and files: `/assets/...` (copied to `public/assets/`). Plain `<img>` is fine (keep the old `loading`/`decoding` attributes); do not switch to `next/image` (it would change sizes/quality).
7. Old `page.html` links become `/page` (`/apartments`, `/villas`, `/about`, `/cinq-by-raghava`). Section links on the home page: `/#process` from other pages.
8. Keep the old code comments' intent: short comments saying what a block is for.

## Design tokens (`app/globals.css`)
- Colours: `paper #FBF8F2`, `paper-2 #F3EEE5`, `sand #E8DECD`, `ink #15233D`, `ink-deep #0C1628`, `ink-night #081020`, `ink-mid #5B6476`, `ink-soft #8A919E`, `brass #A98B5D`, `brass-lt #C9A877`, `brass-glow #E9D3A8`, `rera #3E9B6B`, `line` (ink 14%), `line-lt` (paper 18%). Note: Tailwind `max-[Npx]:` means width < N; the old `max-width:N` includes N, so write `max-[N+1px]:` (e.g. old 860 → `max-[861px]:`). `tab:` and `phone:` are already inclusive.
  Use as `bg-paper`, `text-ink-mid`, `border-line` ...
  Old CSS variables map: `--paper`→`paper`, `--ink`→`ink`, `--display`→`font-display`, `--sans`→`font-sans`, `--ease`→`ease-lux`, `--gx`→spacing `gx` (`px-gx`, `mx-gx`, `pl-gx`).
- Fonts: `font-display` (Cormorant Garamond 300/400/500 + italics), `font-sans` (Jost 300/400/500, the body default). Loaded with `next/font` in `app/layout.js`.
- Easing: `ease-lux` = cubic-bezier(.2,.7,.2,1), `ease-sheet` = cubic-bezier(.22,1,.36,1).
- Custom variants: `tab:` (max-width 1240px), `phone:` (max-width 560px, wins over tab), `desk:` (min 1241px), `touch:` (hover: none), `hover-device:` (hover: hover).
- Utilities: `glass` (header glass from `--g-bg/--g-bd/--g-sh`), `no-glass`, `chev` (6px border chevron), `ico` (stroke icon: `<svg className="ico size-[18px]">`).

## Shared pieces (ready — use them, do not copy them)
- `components/Header.js` — `<Header home />` on the home page; `<Header current="apartments" />`, `current="about"`, `<Header light />` (starts in light glass, e.g. project pages).
  It reads the page: **mark the hero with `data-hero`** (header becomes the bar when the hero's bottom passes 90px) and **mark every dark band with `data-dark`** (header turns to dark glass over it). Includes the phone menu.
- `components/Footer.js` — `<Footer home />` or `<Footer credit="..." />` (the small credit line differs per page). It is dark and marked `data-dark`.
- `components/SmoothScroll.js` — Lenis is already running on every page (in the root layout), on the GSAP ticker with ScrollTrigger registered. `window.__lenis` is the instance; `import { scrollToTarget } from '@/components/SmoothScroll'`. In-page `#links` already glide.
- `components/ProjectCard.js` — the project card (old `gcard.js` + `gcard.css`): `<ProjectCard card={cardItem(row, type, n)} pre eager delay />`. Helpers in `lib/cards.js`: `cardItem`, `cardGrid` (the 4/3/2/1 column grid classes), `waLink(text)`.
- `components/useMedia.js` — `useMedia('(max-width: 760px)')`.
- `lib/listings.js` — the project lists (old `listings-data.js`): `D.apartments`, `D.villas`, `D.stock`, `D.pages[name]` = slug (no `.html`).

## Checking your work
- `node tools/shot.mjs <url> <out.jpg> [width] [height] [scrollY|full]` takes a headless screenshot and prints console errors.
  Compare old and new at the same size, e.g. `node tools/shot.mjs http://localhost:5188/index.html old.jpg 1440 900 full` and the same for `http://localhost:3000/`.
  Check 1440x900, 820x1180 and 390x844. Run one screenshot at a time (memory). Put screenshots in your scratchpad, not in the project.
- Watch the dev server for compile errors: fetch the page with curl and look for the error overlay text, or check the screenshot's console errors.
