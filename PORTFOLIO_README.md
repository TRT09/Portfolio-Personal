# Portfolio

A premium, enterprise-grade engineering portfolio built with Next.js (App
Router), TypeScript, Tailwind CSS, and Framer Motion. Built around two real
flagship products — **ATLASOPS** (supply chain operational intelligence)
and **EOCC HQ** (emergency operations command center) — with case-study
content sourced directly from their live marketing sites.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

> **Note on fonts:** this build environment couldn't reach
> `fonts.googleapis.com`, so `globals.css` currently falls back to a local
> system-font stack ("Geist" → "Inter" → system-ui) instead of
> `next/font/google`. If your deploy environment has normal internet access,
> you can restore real Geist/Geist Mono by reverting `src/app/layout.tsx` to
> import from `next/font/google` (see the comment there) — the visual design
> already accounts for either case.

## What's real vs. placeholder

**Real, sourced content:**
- All ATLASOPS and EOCC HQ case study content (problem, solution, features,
  architecture, security, tech stack) — pulled directly from
  atlasops.online and eocchq.online.
- Live demo / docs links for both products.

**Clearly marked placeholders — search the codebase for `TODO`:**
- `src/content/site.ts` — your name, title, email, GitHub, LinkedIn, resume.
- `src/content/experience.ts` — work experience, education, certifications.
- `src/content/skills.ts` — pre-filled with the real stack visible in both
  products; adjust to reflect your complete skill set.
- `src/content/projects.ts` — the `challenge` and `lessons` fields for each
  case study are placeholders (these are personal/internal details not on
  the public marketing sites). Also `githubUrl` for each project.
- `public/projects/atlasops/` and `public/projects/eocc-hq/` — drop real
  product screenshots here, then update the `src` prop on the
  `<ScreenshotFrame />` components in
  `src/app/case-studies/[slug]/page.tsx`.
- `/public/resume.pdf` — add your résumé.
- `/public/og-image.png` and `/public/favicon.ico` — replace with your real
  social preview image and favicon.
- `siteUrl` constants in `src/app/layout.tsx`, `src/app/sitemap.ts`, and
  `src/app/robots.ts` — replace `https://example.com` with your real domain.
- The contact form in `src/components/sections/Contact.tsx` currently only
  simulates submission — wire it to a real backend (API route, Formspree,
  Resend, etc.) before relying on it.

## Structure

```
src/
  app/
    layout.tsx              Root layout, metadata, JSON-LD
    page.tsx                Homepage (assembles all sections)
    case-studies/[slug]/     Dynamic case study pages (ATLASOPS, EOCC HQ)
    sitemap.ts / robots.ts
  components/
    layout/                 Navbar, Footer
    sections/                Hero, About, FeaturedProjects, Skills,
                              ArchitecturePhilosophy, Experience, Contact,
                              plus case-study building blocks
    motion/                  Reveal, StaggerGroup, AnimatedCounter, Magnetic,
                              SmoothScrollProvider (Lenis)
    ui/                      Button, Badge/Eyebrow, StatusReadout
  content/                   All copy & data — separated from components
  lib/                       cn() utility
```

## Design system

- **Palette:** warm paper background (`#FAFAF8`), near-black ink
  (`#0B0E14`), operational green as the primary signal/accent, with amber
  and clay reserved strictly for risk/alert contexts — mirroring the actual
  UI language of both showcased products.
- **Type:** Geist (display + body) paired with Geist Mono for data, stats,
  and system-status readouts.
- **Signature motif:** a persistent "SYS.STATUS: OPERATIONAL" readout
  (`<StatusReadout />`) that recurs in the nav and footer — a deliberate
  callback to the Mission Control language used in both ATLASOPS and EOCC
  HQ.

## Performance & accessibility

- All animations respect `prefers-reduced-motion`.
- Visible keyboard focus states throughout.
- Static generation (SSG) for all routes — no client data fetching on the
  critical path.
- Images use `next/image` with explicit `sizes` for responsive loading.
