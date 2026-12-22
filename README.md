# Khorn Molika — Portfolio

Editorial portfolio for **Khorn Molika**, a full-stack developer at the FinTech Center of the General Secretariat of FSA in Phnom Penh, Cambodia.

The visual direction follows a paper-grid, paste-up poster concept: heavy black display type, red marker accents, framed cutout photography, torn-paper bands, coloured tool tiles and bold interface previews built in code from real project features.

## Live

- **Site:** [khornmolika.com](https://khornmolika.com)
- **GitHub:** [github.com/KhornMolika/portfolio](https://github.com/KhornMolika/portfolio)

## Stack

- **Next.js 16** (App Router, static rendering for home and case studies)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** with CSS custom-property design tokens
- **shadcn/ui** primitives (Button, Sheet, Tooltip, Sonner) restyled to the paper / ink / red system
- **ReactBits** components — SplitText, ScrollReveal, SpotlightCard, Magnet
- **GSAP + ScrollTrigger + `@gsap/react`** — masthead reveal, tech marquee, 3D photo-card tilt, torn-band + decorative scroll parallax, pinned work rail, GSAP page-transition wipe, animated headings, footer wordmark, hide-on-scroll navbar with sliding active-section pill + scroll progress, and staggered section reveals
- **Lenis** smooth scrolling (disabled for reduced-motion visitors)
- **Lucide** + **React Icons (Simple Icons / Font Awesome)** for real social and technology logos
- **Sonner** toast feedback

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero poster, framed portrait card, HELLO intro, torn-band portrait statement, featured Assessment Service build with interactive quiz, selected work rail, archive, experience & education, toolkit, contact |
| `/work/assessment-service` | Case study: reusable multi-tenant assessment platform |
| `/work/fsa-super-app` | Case study: FSA Super App Integration Platform proof of concept |
| `/work/hotel-reservation-system` | Case study: Hotel Reservation System team project |
| `/work/[slug]` | Statically generated from `src/content/portfolio.ts`; unknown slugs return 404 |

Additional routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/Khorn-Molika-Resume.pdf`, `/og-image.png`, `/favicon.svg`.

## Getting started

Requires Node.js 20.9+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm lint       # ESLint
pnpm typecheck  # TypeScript, no emit
pnpm build      # production build
pnpm start      # serve the production build
```

Copy `.env.example` to `.env.local` when overriding the canonical URL:

```bash
NEXT_PUBLIC_SITE_URL=https://khornmolika.com
```

## Editing content

All copy and structured content lives in [`src/content/portfolio.ts`](src/content/portfolio.ts):

- `siteConfig`, `navItems`, `hero`
- `featuredProjects`, `archiveProjects`
- `experience`, `education`, `skillGroups`
- `contact`, `caseStudies`, `caseStudyOrder`

Assets:

- `public/images/portrait-avatar.png` — clean transparent cutout of the real photo, used in the framed photo card and torn band
- `public/images/avatar-head.png` — square head-and-shoulders crop used as the contact-card avatar
- `public/Khorn-Molika-Resume.pdf` — one-page public résumé (referee contacts removed)
- `public/og-image.png` — 1200×630 social preview for the home page
- `public/og/{slug}.png` — dedicated 1200×630 Open Graph cards for each case study
- `public/favicon.svg` — KM. mark

## Project structure

```text
src/
  app/
    layout.tsx                 fonts, metadata, JSON-LD, header/footer, toaster
    page.tsx                   home
    work/[slug]/page.tsx       generated case studies
    globals.css                theme tokens, paper grid, utilities, Lenis
    sitemap.ts, robots.ts, manifest.ts, not-found.tsx
  components/
    brand/monogram.tsx         KM., Burst, Star4, TornEdge, ArrowDoodle
    layout/                    site-header, site-footer, smooth-scroll
    sections/                  hero, torn-band, assessment, work, experience, toolkit, contact
    previews/project-previews.tsx   built-in interface stills for projects
    assessment/quiz-demo.tsx   interactive quiz (keyboard + screen-reader accessible)
    motion/                    Reveal, ScrollProgress
    ui/                        shadcn/ui primitives
    SplitText.tsx, ScrollReveal.tsx, SpotlightCard.tsx, Magnet.tsx  ReactBits components
  content/portfolio.ts         all editable content
  lib/utils.ts
```

## Content notes

- Project descriptions use only information already public in Khorn Molika's repositories, her résumé, or her public LinkedIn profile (`linkedin.com/in/molika-khorn-458811368`).
- Assessment Service and FSA Super App are labelled as FinTech Center of the General Secretariat of FSA work (Full-Stack Engineering Intern and Full-Stack Developer respectively); Hotel Reservation System and Smart Pet Feeder are labelled as team or university group projects. Older or mostly third-party repositories are not presented as personal work.
- Current role, employment dates, education dates and the LetsDefend SOC membership were cross-checked against her public LinkedIn profile in December 2026.
- Interface previews are illustrative UI stills built in code from documented project features — they are not represented as production screenshots, and they contain no invented user counts or performance metrics.
- The portrait uses the real photograph as provided: background removed, original outfit retained, and placed on the paper-grid card, torn band and contact-card avatar. Her face, glasses and hair are unchanged from the original photo.

## Deployment

The site is deployed on Vercel at **khornmolika.com** (primary) with `www.khornmolika.com` redirected to the apex domain.

- Vercel project: `khornmolika-portfolio` (scope `porkeats-projects`)
- Production env: `NEXT_PUBLIC_SITE_URL=https://khornmolika.com`
- Deploy: `vercel --prod` from this folder
- **DNS (Name.com):** the domain is still on Name.com nameservers. Either replace the parking A records with the Vercel targets below, or switch nameservers to `ns1.vercel-dns.com` and `ns2.vercel-dns.com`:

  | Type | Host | Value |
  | --- | --- | --- |
  | A | `@` | `76.76.21.21` |
  | A | `www` | `76.76.21.21` |

  Remove the old parking record (`91.195.240.94`) and any conflicting A/AAAA/CNAME records. Vercel then verifies the domain and issues SSL automatically.
- Automatic deployments on push require connecting `KhornMolika/portfolio` inside the Vercel project's Git settings (the CLI account `sengporkeat` could not access the GitHub repo directly). Until then, deploy with `vercel --prod`.

## Credits

- Fonts: **Archivo Black** and **Space Grotesk** via `next/font/google`
- Components: [ReactBits](https://reactbits.dev) and [shadcn/ui](https://ui.shadcn.com)
- Icons: [Lucide](https://lucide.dev)
- Motion: [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering)
- Portrait, résumé and project content: Khorn Molika
