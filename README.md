# NSI Security website

Next.js 16 · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText) · Lenis · Motion

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where things live

| What | File |
| --- | --- |
| All copy (services, team, testimonials, contact details) | `src/lib/content.ts` |
| Colours, fonts, paper texture | `src/app/globals.css` (`--color-signal` is the accent, `--flow` the gradient) |
| Page section order | `src/app/page.tsx` |
| Sections | `src/components/sections/*` |
| Line drawings (racks, icons, wireframes) | `src/components/drawings.tsx` |
| Logo component | `src/components/logo.tsx` |
| Logo files (sphere logo: full, compact for small sizes, light and dark) | `public/brand/nsi-logo*`, `nsi-sphere.svg` |

## Motion

- **Lenis** smooth scroll runs on GSAP's ticker (`components/providers/smooth-scroll.tsx`).
- **Hero**: a rotating dotted sphere drawn on canvas (`components/ui/dot-sphere.tsx`).
- **GSAP**: preloader, hero line reveals, line-drawing SVGs (`lib/draw.ts`), the pinned
  network floor-plan scene (`sections/network-story.tsx`), scroll-scrubbed text colour reveal,
  process timeline, uptime bars, fade-ups on any `[data-reveal]` element.
- **Aceternity-style**: infinite marquee, 3D tilt card, text hover effect (footer wordmark), timeline.
- **Watermelon-style**: magnetic buttons, number ticker, scroll text reveal, animated testimonials.
- Everything respects `prefers-reduced-motion`.

## To do before launch

- The contact form opens the visitor's email app (`mailto:`); hook it to a form backend if preferred.
- Newsletter form and insight cards are not wired to anything yet.
- Review the new marketing copy in `content.ts` (problems, story steps, preloader).
