# Portfolio — Aryan Dubey

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis.
Deploys to Vercel as a fully static site.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

```
src/
  app/
    layout.tsx               Fonts (Geist / Geist Mono), SEO metadata, JSON-LD
    page.tsx                 Homepage: Hero → About → Work → Skills → Building now → Contact
    case-studies/[slug]/     Deep-dive pages for ATLASOPS and EOCC HQ
    opengraph-image.tsx      Generated 1200×630 social card
    icon.svg                 AD favicon
    sitemap.ts / robots.ts
  components/
    layout/                  Navbar (active-section pill, mobile menu), Footer
    sections/                Hero, TerminalCard, About, FeaturedProjects, ProjectShowcase,
                             Skills, CurrentlyBuilding, Contact, case-study building blocks
    motion/                  Reveal / StaggerGroup, SmoothScrollProvider (Lenis + scrollToId)
    ui/                      Button, AnchorLink, Badge / Eyebrow / Tag, Monogram,
                             SocialLinks, CopyEmail
  content/                   All copy and data — edit these, not the components
```

## Editing content

- `src/content/site.ts` — name, headline, email, GitHub, LinkedIn, site URL, nav.
- `src/content/projects.ts` — project copy (`shortDescription`, `problemLine`, `stack`
  drive the homepage; the rest drives the case-study pages).
- `src/content/skills.ts`, `src/content/currentlyBuilding.ts`.
- Screenshots live in `public/projects/<slug>/`. To use a new one, update
  `heroScreenshot` in `projects.ts` and its pixel size in `ProjectShowcase.tsx` /
  `ScreenshotFrame.tsx` (`screenshotSizes` / `knownSizes`).

## Design system

- Dark-first: near-black `#0a0a0b`, graphite surfaces, hairline borders at 7–12% white.
- One accent: electric lime `#c8f03c` (`signal` token). EOCC uses amber only as its
  project tint.
- Type: Geist for everything, Geist Mono for labels, tags and metadata.
- Motion: one-time entrance and scroll reveals only; everything respects
  `prefers-reduced-motion` (CSS + Framer `MotionConfig reducedMotion="user"`).
