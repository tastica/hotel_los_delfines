# Delfines — build brief for section agents

You are building ONE part of a single-page, design-only landing page for **Delfines Collection Hotel by Mercure** (Equipetrol, Santa Cruz de la Sierra, Bolivia). The client brief is at `docs/DESIGN_DECISIONS.md` — read the sections relevant to you. The goal is a site that looks **magnificent**: cinematic, architectural, editorial (references: Aqua Viva resort site, ROMEO Collection, Apple MacBook Pro scroll storytelling). It must still feel calm and premium, not like a game.

## Stack (already installed — do not add dependencies without a strong reason; if you must, use `bun add`, never npm/yarn)
- Next.js 16 (App Router, Turbopack, React 19.3, `cacheComponents: true`). APIs may differ from your training data: when unsure, read `node_modules/next/dist/docs/` (e.g. `app/api-reference/components/image.md`).
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css` — no tailwind.config).
- shadcn/ui **base-nova style, built on Base UI (`@base-ui/react`), NOT Radix**. There is no `asChild`; composition uses the `render` prop (e.g. `<DialogTrigger render={<Button />}>`). Read the component file in `src/components/ui/` before using it. Installed: button, sheet, dialog, calendar (react-day-picker), popover, select, separator, badge, tooltip, sonner.
- Motion: `motion` (import from `"motion/react"`), `gsap` + `gsap/ScrollTrigger` + `@gsap/react` (`useGSAP`), `lenis` (already running globally, synced to the GSAP ticker; do not create another Lenis).
- 3D: `three`, `@react-three/fiber`, `@react-three/drei`.
- Icons: `lucide-react`. Dates: `date-fns` (use `es` / `enUS` locales).

## Shared foundation (read these, use them, DO NOT edit them)
- `src/app/globals.css` — tokens. Tailwind colors: `ink` (#17144E navy), `ink-deep` (#0E0C33), `brand` (#F4B900 yellow), `paper` (#FAF9F6), `surface` (#fff), `text` (#1F2024), `subtle` (#5D626A), `divider` (#DDDCD6), `pool` (#2BB3C9). Fonts: `font-sans` (Inter), `font-display` (Inter Tight). Utilities: `text-hero`, `text-section`, `text-intro`, `text-body`, `text-label`, `container-x` (1440 max + fluid gutter), `section-y` (fluid section padding), `grain` (film-grain overlay). Easings: `ease-expo`, `ease-quart`.
- `src/lib/content.ts` — ALL copy, Spanish + English. Get it via `const { t, locale } = useI18n()` from `@/components/providers/i18n`. Never hardcode user-visible copy in components (aria-labels for purely decorative/icon controls may use `locale === "es" ? … : …`). If you truly need a new string, list it in your final report instead of editing content.ts.
- `src/lib/media.ts` — `photos.*` (src, width, height, `alt[locale]`), `videos.*` (src, poster, credit), `logo`, `logoTrim` (same supplied logo, white margins trimmed, white background).
- `src/lib/motion.ts` — `ease.expo`, `ease.quart`, `duration.*`, `gsapEase.*`.
- `src/components/motion/reveal.tsx` (`<Reveal>` fade-up on view), `reveal-text.tsx` (`<RevealText lines={[...]}>` masked line headline reveal), `image-reveal.tsx` (`<ImageReveal photo={photos.x} parallax={8} from="bottom">` clip-mask reveal + parallax; caller sizes the wrapper).
- `src/components/providers/booking.tsx` — every booking CTA calls `useBooking().open()`.
- `src/components/providers/smooth-scroll.tsx` — `scrollToId(id)` for in-page navigation.
- Section ids (fixed): `inicio` (hero), `equipetrol`, `habitaciones`, `rooftop`, `desayuno`, `ubicacion`, `reservar` (closing).

## Art direction
- Palette balance ≈ 70% light neutrals (paper), 20–25% imagery + navy, 5–10% yellow. Yellow is an accent (thin rules, dots, focus, the primary CTA fill with navy text), never white small text on yellow.
- Type: huge, tight, confident display headlines (Inter Tight semibold, negative tracking) paired with short, precise copy. Labels small uppercase tracked. Use few type sizes.
- Composition: 12-col desktop / 4-col mobile thinking. Mix full-bleed cinematic moments with quiet editorial panels. Avoid identical card grids. Crisp geometry; radius 12–20px sparingly (controls, framed images).
- Motion: one focal point per scene. Text reveals 500–800ms with 12–24px rise; image reveals 700–1200ms mask + 1.04→1 scale; scroll-scrubbed scenes tied to section progress. Ease-out only, no bounce, no scroll hijacking (pinning with normal scroll is fine), no autoplay audio.
- Treat the photographs with respect: no arbitrary crops that hide the subject, subtle gradients only where text sits on imagery.
- Quality bar: this must look like an award-level agency site. Details matter: hairline dividers, index numbers ("01 / 03"), small captions, consistent spacing, careful hover/focus states, tasteful micro-interactions.

## Hard rules
1. **Only create/edit the files you own** (listed in your task). You may create new files inside your own folder (named in your task). Don't touch other agents' files, globals.css, content.ts, media.ts, providers, or the `ui/` components.
2. Accessibility: semantic headings (only the hero has the `h1`; sections use `h2`), meaningful alt text from media.ts, visible keyboard focus, 44×44px minimum touch targets, no hover-only functionality, WCAG AA contrast.
3. `prefers-reduced-motion`: show final content directly, no scroll-linked transforms, no continuous effects (`useReducedMotion()` from motion/react, or `gsap.matchMedia()`).
4. Mobile first: must look great at 375px, 768px, 1280px, 1920px. Never horizontal overflow. Use `dvh`/`svh` carefully.
5. Honesty: no fake prices, availability, room categories, amenities or confirmations. Stock video is labeled as illustrative (strings exist in content.ts).
6. Performance: `next/image` with correct `sizes`; `priority` only for the hero image. Videos: `muted playsInline loop`, `preload="none"` or metadata, poster, and only play when in view. Lazy-load any WebGL with a static fallback.
7. Client components need `"use client"`. GSAP: use `useGSAP(() => {...}, { scope: ref })` and register plugins at module scope. Do not break SSR (no `window` at module/render top level).
8. Verification: **do not run `bun run build` or `bun run dev`** (other agents work in parallel and the coordinator runs the build). Check your work with `bunx tsc --noEmit 2>&1 | grep <your-file-names>` and `bunx eslint <your files>`. Errors in other agents' files are not yours — ignore them.
9. Finish with a short report: files created, the design/motion choices you made, anything you could not do, and any strings you'd want added to content.ts.
