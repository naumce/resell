# Oskarplast — website

A premium, motion-driven marketing site for **Oskarplast**, a Macedonian manufacturer of
reinforced-polyester (fibreglass) products — pools, fountains, tanks, playgrounds, saunas and boats —
based in Struga since 1990.

The site is built as a cinematic, per-category product experience: each of the six product fields gets
its own scroll-driven narrative (object → outcome → material → engineering → customisation → range →
projects → process → enquiry).

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **next-intl 4** — trilingual routing: **Macedonian (primary)**, **Albanian**, **English**
- **Tailwind CSS 3** — design tokens in `tailwind.config.ts`
- **Framer Motion** — reveals, parallax, magnetic hovers, interactive engineering/configurator
- **Lenis** — smooth scrolling (disabled under `prefers-reduced-motion`)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000  (default locale mk, served at /)
npm run build      # production build (all 38 pages prerendered)
npm start
npm run typecheck  # tsc --noEmit
```

## Routes

| Path | Page |
|------|------|
| `/` | Home (cinematic hero, category showcase, about, process, CTA) |
| `/proizvodi` | Products overview (six categories) |
| `/proizvodi/[category]` | Full category narrative — `baseni`, `fontani`, `rezervoari`, `igralista`, `sauni-spa`, `plovila` |
| `/proekti` | Projects gallery (filterable) |
| `/za-nas` | About + manufacturing + process |
| `/kontakt` | Enquiry form + contact details |

Locales: `mk` (no prefix, default), `sq` (`/sq/…`), `en` (`/en/…`). Switcher in the header.

## Project shape

```
src/
  app/[locale]/…      # routes (+ sitemap.ts, robots.ts at app root)
  components/
    layout/           # header, mobile nav, footer, wordmark, page hero
    motion/           # SmoothScroll, Reveal, TextReveal, MediaFrame, Magnetic, TechnicalAnnotation
    category/         # CategoryHero, ProductStory, OutcomeSection, MaterialExplorer,
                      # EngineeringReveal, ProductConfigurator, ProductRange, ProcessTimeline, QuoteCta
    home/             # HomeHero, CategoryShowcase, AboutTeaser
    projects/         # ProjectGrid
    forms/            # QuoteForm
    ui/               # Section, SectionHeading, Eyebrow, Cta, icons
  data/               # categories/ (one file per category) + types
  i18n/               # routing, navigation, request config
messages/             # mk.json · sq.json · en.json  (UI chrome)
```

Category marketing copy lives **with the data** (`src/data/categories/*`) as `{ mk, sq, en }` objects.
UI chrome (nav, forms, footer, process) lives in `messages/*.json`.

## Content status — IMPORTANT

The site is built to your content rule: **nothing is fabricated as real.** No invented specifications,
prices, capacities, certifications, or project evidence. Everywhere real material is missing you will see:

- **Photography slots** — clearly-labelled placeholders (`MediaFrame`), never AI/stock shown as a real Oskarplast project.
- **"Placeholder" / "Illustrative" badges** — on product names, configurator options and project cards.
- Real, verified data already in place: company facts (founded 1990, 2,500 m² Struga facility),
  phone numbers, email, and the material properties that are generally true of reinforced polyester.

See **`CONTENT-CHECKLIST.md`** for exactly what to collect before launch.

## The quote form

`QuoteForm` is a **front-end demo** — it validates and shows a success state but does **not** send data yet.
Wire it to email / a CRM before launch (see checklist). It is intentionally the only page-level dynamic
piece; everything else is statically prerendered.
