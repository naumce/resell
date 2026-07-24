# Content-collection checklist

Everything below is currently a **placeholder** or **unset**. Collect it from Oskarplast, then replace.
Nothing here is fabricated in the code — the site openly marks each gap.

## 1. Photography

Real Oskarplast photos are now wired in via `src/data/media.ts` and served from `public/media/`.
The `MediaFrame` component renders a real photo when one exists and a labelled placeholder when it does not.

**Done (real photos in place):**
- [x] **Pools** (`baseni`) — hero, object, outcome, material + 4 gallery shots.
- [x] **Tanks** (`rezervoari`) — hero, object, outcome, material + 2 gallery shots.
- [x] **Playgrounds** (`igralista`) — hero + object.
- [x] **Marine** (`plovila`) — hero/object.
- [x] Facility/manufacturing shot for the About page + site hero (dusk pool).

**Still needed (currently placeholders):**
- [ ] **Fountains** (`fontani`) — no photos supplied yet. Hero, object, outcome, material, projects.
- [ ] **Saunas & spa** (`sauni-spa`) — no photos supplied yet. Same set.
- [ ] **Playgrounds / Marine** — add outcome + material shots (only hero/object exist).
- [ ] Per-product shots for the Range section (currently reuses category gallery).
- [ ] Higher-res material **macro/close-ups** (gel-coat, laminate) for every category.
- [ ] More real **project** photos with sector + a short story each.

To add: drop files in `public/media/` and add entries to `src/data/media.ts` (`categoryMedia[slug]`).

**Rule kept:** never present stock or AI images as real Oskarplast projects.
Some supplied photos carry an `oскарпласт` watermark and IG stickers — reshoot/clean versions ideal before launch.

### 1a. Image alt text (accessibility / SEO)
- [ ] `alt` text in `src/data/media.ts` is currently English only — localise to mk/sq/en.

## 2. Product data (per category — `src/data/categories/*.ts`)

- [ ] Confirm the **real product / model names** (current ones are marked `placeholder: true`).
- [ ] Confirm the **configurator options** for pools & tanks are real offerings (shapes, colours,
      capacities, entry types). Remove or relabel anything not offered. They are currently marked *Illustrative*.
- [ ] Confirm the **engineering layers** shown for pools & tanks match how products are actually built.
- [ ] Add engineering + configurator data for the other categories **only if verifiable**.

## 3. Verified claims (do NOT invent)

Leave blank until Oskarplast confirms, then add:

- [ ] Any **dimensions, capacities, weights**.
- [ ] Any **certifications / standards**.
- [ ] **Warranty / performance** claims.
- [ ] Real **project names, locations, dates, clients**.
- [ ] Markets served / export regions.

## 4. Translations

- [ ] **Macedonian** marketing copy — review by a native marketer (currently solid draft).
- [ ] **Albanian** (`sq`) — needs a native speaker review across `messages/sq.json` and the `sq` fields in `src/data/categories/*`.
- [ ] **English** — review for tone.

## 5. Quote form wiring (`src/components/forms/QuoteForm.tsx`)

- [ ] Connect submission to email (e.g. a Next.js Route Handler → SMTP / Resend) or a CRM.
- [ ] Add spam protection (honeypot / captcha) and server-side validation.
- [ ] Add the file/plan **upload** field from the brief (currently omitted from the demo).
- [ ] Update the success + disclaimer copy once it actually sends.

## 6. Brand & metadata

- [ ] Replace the placeholder SVG **wordmark/mark** (`src/components/layout/Wordmark.tsx`) if a real logo exists.
- [ ] Add a real **Open Graph image** (`opengraph-image` in `src/app/[locale]/`).
- [ ] Add **favicon / app icons** (`src/app/icon.png`, `apple-icon.png`).
- [ ] Confirm the production domain in `src/app/sitemap.ts`, `robots.ts`, and `layout.tsx metadataBase`
      (currently `https://oskarplast.com.mk`).
- [ ] Add a real Google Maps embed / link on `/kontakt` (currently a placeholder frame).
- [ ] Confirm business hours (`contact.hoursValue`) and phone-number owners.

## 7. Nice-to-have (post-launch)

- [ ] Structured data (JSON-LD `Organization` / `LocalBusiness`).
- [ ] Analytics / consent banner.
- [ ] A lightweight CMS so staff can add projects/photos without a deploy.
