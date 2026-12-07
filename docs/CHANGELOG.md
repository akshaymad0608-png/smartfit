# Changelog

All notable changes to FitSmart are documented here. Format based on [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased] — 3D movement guide and focus muscles

### Added
- **Yoga Foundations course** at `/yoga-course`: six beginner sessions (66 minutes) built from the nine poses already written up in `yogaPoses.ts`, with a follow-along player (timer, breath cue, safety note, previous/next, space to pause). Finished sessions are remembered in this browser only. Session data lives in `src/data/yogaCourse.ts`; the prerendered page reads the same file. The only real footage is the existing seated-breathing clip, shown after the last session.
- **3D movement guide** on every workout page and every muscle page: a stylised 3D figure (three.js, built from primitives, no model file) that does the move on a loop with the working muscles glowing blue. Twenty-one movements, drag to turn, pauses when off screen, still pose for reduced-motion, flat-chart fallback without WebGL. three.js loads only on these pages (a separate 126 kB gzip chunk).
- **Focus muscles** on every workout page: body charts for the muscle groups the workout trains, linking to the exercise pages (`focusMuscles` in `src/data/workouts.ts`).
- Movement data lives in `src/features/motion3d/motions.ts` (two poses per rep in joint angles), so a move can be corrected by editing numbers.

### Notes
- Where the real exercise uses a machine (leg press, lat pulldown, leg curl, chest press machine, donkey kicks) the figure shows the closest free movement and says so on the page.
- Muscles on the back of the body are viewed from behind so they are not hidden.

## [Unreleased] — Media and pose fixes

### Fixed
- **Workout images matched to their workouts.** The run workout showed a laptop, the home workout a gym bench and the yoga flow a bare foot; all six now use frames cut from the clip that plays with them (or, for Push-Pull Power, a push frame beside a pull frame).
- **Mislabelled exercise clips.** "Squats with Dumbbells" and "Lunges with Dumbbells" both showed a dumbbell shoulder press (one is now Shoulders > Standing Dumbbell Press, the other removed); "Squats" is a Goblet Squat; "Crunches" is Seated Leg Raises; "Rowing Machine" is a Seated Cable Row; "Bicep Curl" is a Barbell Curl; "Abs Training" is a Seated Dumbbell Twist. Glutes now lead with Lunges.
- **Posters per clip.** Every demo video gets a poster cut from itself (`public/images/posters`), so the still always matches the video; muscle-group images come from the same footage.
- **Muscle diagram redrawn.** The block mannequin is replaced by front and back body charts with shaped muscle groups, cropped to the region that matters.

### Added
- **Yoga poses:** nine pose figures (child's, cat, cow, downward dog, mountain, forward fold, plank, cobra, easy pose) with cues, breath and cautions on the Sunrise Vinyasa Flow page (`src/data/yogaPoses.ts`, `YogaPose.tsx`).
- **Videos where they help:** a "Watch the moves" clip row on every workout page, the matching clip in the spotlight "Watch demo", a "See a session" strip on the home page and the body chart on each muscle page.

## [Unreleased] — SEO and growth pass

### Added

- **Indian / Asian BMI cut-offs** next to the international category on the BMI calculator, and a Quick BMI check on the home page.
- **Three calculator pages** — protein, calorie and water intake — each opening on its own results tab, with a "Sources and method" block on every calculator page.
- **Workout pages** (`/workouts/:slug`, six) with step-by-step instructions, `HowTo` schema and related workouts.
- **Muscle-group pages** (`/exercises/:key`, ten) with form cues per exercise, sets-and-reps guidance, common mistakes and FAQs (`src/data/muscleGuides.ts`).
- **Four articles** — 1500-calorie Indian diet plan, hostel-budget high-protein diet, BMI vs body fat for Indians, protein per day for Indian diets.
- **Real sitemap page** with a link to every page.
- `prerender.mjs` now generates routes for calculator, workout, muscle-group and blog pages from the same source files React renders from.

### Changed

- Hero no longer loads the decorative `hero-bg.jpg` (it was the LCP element in the October audit); `og:image` is a proper 1200x630 branded card (`/images/og-card.jpg`).
- Organization JSON-LD no longer publishes a personal phone number or email; it points to `/contact`.
- AI Coach copy says plainly that plans come from on-device templates, not a live model.
- Thin pages (`/calculators`, `/calculators/ideal-weight`, `/programs`, `/help`, `/accessibility`) carry real content; three blog descriptions shortened.

### Removed

- Root `robots.txt`, which named another domain's sitemap. `public/robots.txt` is the file that ships.

## [2.0.0] — 2026-07-28 — Complete redesign & rebuild

A full, ground-up rebuild from the original dark-theme starter into a premium, production-ready platform.

### Added

- **Design system** — Tailwind v4 `@theme` token layer with semantic light/dark colours, Inter type scale (hero → small), soft elevation, radii and motion tokens.
- **Brand identity** — new SVG logo (heartbeat "S", blue→green), `favicon.svg`, maskable `icon.svg`, wordmark component.
- **Reusable UI kit** — `Button` (polymorphic link/anchor/button), `Card`, `Badge`, `Container`, `Section`/`SectionHeader`, `Input`/`Textarea`, `Modal`, `Tabs`, `Accordion`, `Skeleton`, `Avatar`, `Counter`.
- **Layout** — glass sticky header with mega-menu, animated active route, search (⌘K), dark-mode toggle, profile button, mobile drawer; premium footer with newsletter; scroll-progress bar; back-to-top FAB; scroll restoration; route-transition loader.
- **Pages** — Home (13+ sections), Workouts (filters + spotlight), Nutrition, Calculators, Programs, AI Coach, Blog (search + filter), About (timeline/values/team), Contact (validated form), Dashboard (SVG charts), plus Privacy, Terms, Cookies, Disclaimer, Accessibility, Help, Careers, Press, Sitemap and a custom 404.
- **Calculators** — BMI, BMR (Mifflin-St Jeor), TDEE, calorie target, ideal weight (Devine), body fat (U.S. Navy), lean body mass, protein, macros and water — live results, animated macro donut, BMI scale, and on-demand **PDF report** export.
- **AI Coach** — on-device generator for workouts, meals, weekly plans, goals and motivation, built behind an async, model-swappable interface.
- **SEO** — `Seo` component (title, description, canonical, robots, Open Graph, Twitter) + JSON-LD builders (Organization, Website + SearchAction, Breadcrumb, FAQ, Article); `robots.txt`; `sitemap.xml`.
- **PWA** — installable, offline-capable via `vite-plugin-pwa` + Workbox; web manifest; theme colour.
- **State/data** — TanStack Query provider, React Hook Form + Zod validation, Context API for theme & toasts, localStorage persistence.
- **Animations** — Framer Motion page transitions, scroll reveals, staggered grids, count-ups, floating hero cards, animated charts — all reduced-motion aware.
- **Tooling** — strict TypeScript with project references, ESLint 9 flat config, Prettier, path aliases, manual vendor chunks, `vercel.json` with SPA rewrites and security headers (CSP, X-Frame-Options, etc.).

### Changed

- Migrated from `HashRouter` to `BrowserRouter` with lazy routes.
- Replaced the dark-only palette with a light-first premium theme (`#FAFAF8`) plus a full dark mode.
- Restructured the codebase from a flat layout into a feature-oriented architecture.

### Removed

- Legacy components/pages (`Guide`, `Exercise`, `Diet`, `Plan30Day`, old `Header`/`Footer`/`BMICalculator`) and the outdated Tailwind config.

### Notes

- `npm run build` passes type-check + production build cleanly.
- Bundle is route-split; jsPDF (~118 kB gzip) loads only when a report is downloaded.
