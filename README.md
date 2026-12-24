# Khorn Molika: Portfolio

Editorial portfolio for **Khorn Molika**, a full-stack developer at the FinTech Center of the General Secretariat of FSA in Phnom Penh, Cambodia.

The visual direction follows a paper-grid, paste-up poster concept in a moon-cream, green-olive and dark-chocolate palette: heavy chocolate display type, olive marker accents, framed cutout photography, torn-paper bands, coloured tool tiles and bold interface previews built in code from real project features.

## Live

- **Site:** [khornmolika.com](https://khornmolika.com)
- **GitHub:** [github.com/KhornMolika/portfolio](https://github.com/KhornMolika/portfolio)

## Stack

- **Next.js 16** (App Router, static rendering for home, case studies and notes)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** with CSS custom-property design tokens (palette: moon cream `#FFFBD3`, green olive `#8AA832`, dark chocolate `#331915`)
- **shadcn/ui** primitives (Button, Sheet, Tooltip, Sonner) restyled to the cream / chocolate / olive system
- **ReactBits** components: SplitText, LogoLoop, TiltedCard, SpotlightCard, Magnet
- **GSAP + ScrollTrigger + `@gsap/react`**: masthead reveal, tech logo loop, 3D photo-card tilt, torn-band + decorative scroll parallax, pinned work rail, GSAP page-transition wipe, animated headings, footer wordmark, hide-on-scroll navbar with active-section pill + scroll progress
- **Lenis** smooth scrolling (disabled for reduced-motion visitors)
- **Lucide** + **React Icons (Simple Icons / Font Awesome)** for real social and technology icons
- **Sonner** toast feedback
- **Vercel Web Analytics + Speed Insights** with lightweight click events for résumé, case studies, notes, social links and email copy
- **GitHub Actions CI**: typecheck, lint and production build on push / PR

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero poster, framed portrait card, intro, torn-band portrait, featured Assessment Service build with interactive quiz, selected work rail, experience & education, toolkit, notes preview and contact |
| `/notes` | Engineering notes index |
| `/notes/multi-tenant-assessment-api` | Designing a multi-tenant assessment API |
| `/notes/super-app-mini-app-release-pipeline` | Inside a Super App mini-app release pipeline |
| `/notes/security-defaults-for-internal-services` | Security defaults for internal services |
| `/work/assessment-service` | Case study with interactive architecture explorer |
| `/work/fsa-super-app` | Case study with interactive release-pipeline explorer |
| `/work/hotel-reservation-system` | Case study with frontend / API / infrastructure explorer |
| `/work/[slug]`, `/notes/[slug]` | Statically generated from `src/content/`; unknown slugs return 404 |

Additional routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/Khorn-Molika-Resume.pdf`, `/og-image.png`, `/og/{slug}.png`, `/og/notes/{slug}.png`, `/favicon.svg`.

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

Structured copy lives in:

- [`src/content/portfolio.ts`](src/content/portfolio.ts): `siteConfig`, `navItems`, `hero`, `toolkit`, `featuredProjects`, `archiveProjects`, `experience`, `education`, `skillGroups`, `contact`, `caseStudies`, `caseStudyOrder`
- [`src/content/notes.ts`](src/content/notes.ts): engineering notes, stack icons, chapters and related case studies

Assets:

- `public/images/portrait-avatar.png`: clean transparent cutout of the real photo, used in the framed photo card and torn band
- `public/images/avatar-head.png`: square head-and-shoulders crop used as the contact-card avatar
- `public/Khorn-Molika-Resume.pdf`: one-page public résumé (referee contacts removed)
- `public/og-image.png`: 1200×630 Open Graph image for the home page
- `public/og/{slug}.png`: dedicated Open Graph cards for each case study
- `public/og/notes/{slug}.png`: dedicated Open Graph cards for each note
- `public/favicon.svg`: KM. mark

## Project structure

```text
src/
  app/
    layout.tsx                 fonts, metadata, JSON-LD, analytics, transitions, header/footer
    page.tsx                   home
    work/[slug]/page.tsx       generated case studies with architecture explorer
    notes/page.tsx             notes index
    notes/[slug]/page.tsx      generated notes
    globals.css                theme tokens, paper grid, utilities, Lenis
    sitemap.ts, robots.ts, manifest.ts, not-found.tsx
  components/
    analytics/                 click event tracking listener
    brand/                     monogram, Burst, Star4, TornEdge, ArrowDoodle, real tech logos
    layout/                    site-header, site-footer, smooth-scroll, footer-wordmark
    sections/                  hero, tech-marquee, torn-band, assessment, work, experience, toolkit, notes, contact
    previews/                  built-in interface stills for projects
    assessment/                interactive quiz (keyboard + screen-reader accessible)
    work/                      interactive case-study architecture explorer
    motion/                    Reveal, Parallax, PageTransition, ScrollProgress, AnimatedHeading
    ui/                        shadcn/ui primitives
    SplitText.tsx, LogoLoop.tsx, TiltedCard.tsx, SpotlightCard.tsx, Magnet.tsx  ReactBits components
  content/                     portfolio.ts, notes.ts
  lib/                         utils.ts, analytics.ts
.github/workflows/ci.yml       typecheck + lint + build
```

## Content notes

- Project descriptions use only information already public in Khorn Molika's repositories, her résumé, or her public LinkedIn profile (`linkedin.com/in/molika-khorn-458811368`).
- Assessment Service and FSA Super App are labelled as FinTech Center of the General Secretariat of FSA work (Full-Stack Engineering Intern and Full-Stack Developer respectively); Hotel Reservation System and Smart Pet Feeder are labelled as team or university group projects. Older or mostly third-party repositories are not presented as personal work.
- Current role, employment dates, education dates and the LetsDefend SOC membership were cross-checked against her public LinkedIn profile in December 2026.
- Engineering notes are short first-person drafts based on her public project work: review/edit the wording before sharing widely.
- Interface previews and the interactive "Inside the build" tabs are illustrative, built from documented project features: they are not represented as production screenshots.
- The portrait uses the real photograph as provided: background removed, original outfit retained, placed on the paper-grid card, torn band and contact-card avatar. Her face, glasses and hair are unchanged.

## Deployment

The site is live on Vercel at **https://khornmolika.com**, with **https://www.khornmolika.com** returning a `308` redirect to the apex domain.

- Vercel project: `khornmolika-portfolio` (scope `porkeats-projects`)
- Production env: `NEXT_PUBLIC_SITE_URL=https://khornmolika.com`
- Deploy: `vercel --prod` from this folder
- DNS: Name.com DNS with `A @ → 76.76.21.21` and `A www → 76.76.21.21`; both verified, SSL issued and active. Switching to Vercel nameservers is optional.
- Vercel Web Analytics: `@vercel/analytics` is installed and loaded in the root layout. Enable **Web Analytics** in the Vercel project dashboard if it is not already on. Speed Insights data is available in the **Speed Insights** tab after traffic arrives.
- Automatic Git deployments require connecting `KhornMolika/portfolio` inside Vercel project Git settings (the CLI account `sengporkeat` could not access the GitHub repo directly). Until then, deploy with `vercel --prod`; CI still runs on every GitHub push.

## Credits

- Fonts: **Bricolage Grotesque** and **Manrope** via `next/font/google`
- Components: [ReactBits](https://reactbits.dev) and [shadcn/ui](https://ui.shadcn.com)
- Icons: [Lucide](https://lucide.dev), [React Icons](https://react-icons.github.io/react-icons)
- Motion: [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering)
- Portrait, résumé and project content: Khorn Molika
