# FutureCraft Apps: Project Context (read this first)

Hand this file to any AI tool or developer so they can continue the project with the same energy, structure and creative direction.

## 1. What this is
Marketing/landing website for **FutureCraft Apps**, a small Android app studio ("Turning ideas into apps"). It is a redesign of https://futurecraftapps.com/ (old WordPress/Elementor site). The goal is a bold, modern, animated, "poster-like" site, not a generic SaaS template.

- Stack: **Next.js 15 (App Router) + JavaScript (no TypeScript) + Tailwind CSS 3.4**. No UI library. No animation library: CSS keyframes + small client components.
- Brand: logo icon at `public/images/brand/logo.png` (purple/blue "F" mark). Wordmark = "**Future**Craft" (bold + regular, dark grey `#4a4448`).
- Contact: support@futurecraftapps.com. Google Play developer URL is set in `src/config/site.js`.

## 2. Real content (do not invent facts)
- Claim: **1.3 Million downloads across all apps**.
- **Excelled**: Excel Spreadsheet & Table App. 10,00,000 downloads. Play id `com.excel.spreadsheet`. More products: Invoice Maker (`com.invoice.billing.maker`), Inventory Excel Spreadsheet (`com.inventory.spreadsheet`), Message Editor & Sender (`com.whats.text.editor`), Budget Spreadsheet Planner (`com.budget.spreadsheet`), TimetableNotes (`com.andromedaAppys.app.NewTimetableNotes`).
- **Upsheet**: Google Sheets made easy (forms, sub-sheets, multi-account, barcode scanning, attendance/budget/timesheet templates). 2,16,000 downloads. `com.spreadsheet.app`.
- **EasyTable**: Timetable & Schedule Maker (share schedules, export Excel/PDF, vertical/horizontal views). 1,49,000 downloads. `com.timetable.notes`.
- About copy and 3 testimonials (Karthik D, Angelus Watson, Nath Suman) are verbatim from the old site and live in `features/about/data` and `features/testimonials/data`.
- Indian digit grouping is intentional for download counts (10,00,000).

## 3. Creative theme: "Light Poster"
Big, loud, confident typography; flat saturated colour bands; playful floating details; everything moves a little.

**Palette (single source of truth: `src/styles/tokens.css`, consumed by Tailwind)**
| token | hex | use |
|---|---|---|
| ink | #0b1b1f | text, dark bands |
| teal | #0f4c57 | "IDEAS", stats band |
| lime | #c6f432 | accent, marquee, About band, buttons |
| lilac | #e9e3fb | hero background (with dot grid) |
| violet | #5b3fc4 | CTA band, accents |
| coral | #ff9b7a | About orb / accents |
| cream | #fff3c4 | spare |
App panel pastels: Excelled `#b9f0c8`/`#1f8a4c`, Upsheet `#ffc9c2`/`#d23b3b`, EasyTable `#d6c9ff`/`#5b3fc4`.

**Type**: `Anton` (display, all-caps poster headlines, `font-display`) + `Inter` (body, 400/600/700). About/Testimonials headings use Inter heavy with very tight tracking (-0.05 to -0.07em), lowercase for "about us.".

**Motion language** (keep consistent): floating `bob`, rotating 4-point `Sparkle` decorations, scrolling marquee, rise-in on load (`animate-up`), scroll `Reveal`, hover lift (`-translate-y-2.5` + big soft shadow), pointer `Tilt`, `CountUp`. Respect `prefers-reduced-motion` (handled in `styles/animations.css` and in the testimonial stage).

**Rules of taste**: no stock photos, no emoji, no generic gradients; use drawn CSS shapes, phone mockups, colour blocks, icons (stroke SVG in `lib/icons.js`). Every section gets its own flat background colour. Fill space with purposeful details (chips, sparkles, big letters), never leave big empty white areas.

## 4. Page structure (src/features/home/components/HomePage.js)
1. **Hero** (lilac + dot grid): giant "IDEAS" / "APPS" behind a floating phone, floating chips, stat, CTA.
2. **MarqueeStrip**: two seamless infinite rows moving in opposite directions (lime/ink), 14 highlights (Excel editor, Smart timetables, Inventory management, Budget planner, Attendance/Expense/Timesheet tracker, PDF export, Custom templates, Schedule maker, Barcode scanning...). Lists live in `home.content.js -> marqueeRows`; each group must be wider than the screen so the loop has no gap.
3. **AppsShowcase** (ink) reserves the final Indian-formatted counter width to keep the downloads label still.
   - Desktop (>900px): 3 sticky stacking panels (`AppsStack`), CSS-drawn animated phone per app, tilt, count-up, giant outlined letter, floating chips.
   - Mobile (<=900px) uses AppsList with three equal-height, evenly spaced cards and centered, fully visible phones. No pinning, reveal, dots or scroll hint. Counts and phone screens still animate.
   - **"More from the studio" dock**: real Google Play icons (hotlinked from play-lh.googleusercontent.com, letter-tile fallback via `AppLogo`) for Excelled (5 apps) and Upsheet (3 apps); EasyTable has none. Data in `features/apps/data/apps.js`.
4. **StatsBand** (teal): 1.3M+. (The old "Built for getting things done" features section was deleted on purpose; do not re-add.)
5. **AboutSection** (lime): inspired by a reference poster ("about us." giant tight lowercase type + "nice to meet you" text block). Photo replaced by drifting blurred colour orbs, barcode strip (nod to Upsheet), glass text card, floating value chips.
6. **TestimonialsStage** (white) fills one desktop screen. The four cards enter once from left, top, right and bottom when the section appears, then float around the large Testimonials heading. On mobile, equal-height speech bubbles with initials loop left in two identical groups. Touch pauses the row. The duplicate group is hidden from assistive technology. Reduced motion shows static cards with manual horizontal scrolling on mobile. Only Gitanjali Behera has a source in the data.
7. **ContactSection** (ink, id `talk`): inspired by a reference "LET'S GET IN TOUCH" layout: giant Anton title (TOUCH in lime) with a lime circle + outlined half-disc, right side underline-only form (Full name, Email, Phone, Message, lime circle arrow button) and email / Google Play info. The form sends name, email, phone, message, the `_honey` honeypot and subject `feedback` to FormSubmit via a form-encoded AJAX POST that accepts JSON and avoids a separate browser preflight. Set `NEXT_PUBLIC_CONTACT_FORM_EMAIL` at build time to override the recipient. It defaults to `siteConfig.email`, which remains the public contact and fallback link. The button is disabled while sending. Only a successful response clears the fields. Activation requests and unconfirmed delivery (including a two-minute timeout) preserve the message and show the direct contact link. There is no automatic retry. **The contact section + footer together fill exactly one screen on desktop** (`min-h-[calc(100svh-88px)]` + 88px footer; title sized with `svh`). **Footer** (ink): "Find our apps on Google Play", "© 2024 Future Craft Apps", "Mail us: support@futurecraftapps.com" (mailto with `?subject=feedback`).

## 5. Architecture (feature-based)
```
src/
  app/            routing only; thin pages (layout.js loads fonts + Footer)
  features/       self-contained: components/ + data/ + index.js (public API)
    home/ apps/ about/ testimonials/ contact/ legal/
  components/     shared only: layout/ (Navbar, Footer), ui/ (Button, Section, SectionTitle, Icon, IconTile, Sparkle), motion/ (Reveal, Marquee, CountUp, Tilt)
  config/         site.js, navigation.js
  styles/         tokens.css, animations.css
  hooks/          useInView
  lib/            routes.js, icons.js, seo.js
```
Rules: pages stay thin; features import other features only via their `index.js`; shared `components/` contain no feature content; **all copy lives in `data/*.js`, not JSX**; colours only via tokens; new Tailwind keyframes go in `tailwind.config.js`.
Path alias: `@/*` -> `src/*`.

## 5b. Hidden legal pages (IMPORTANT)
Six routes exist only as direct URLs for app-store listings, mirroring the old site: `/easytable/privacy_policy`, `/easytable/termsofuse`, `/markeasy/terms-of-use`, `/markeasy/privacy-policy`, `/shiftwise/privacy-policy`, `/shiftwise/termsofuse`. Content lives in `features/legal/data/legal.content.js`. EasyTable terms use the shared terms template dated 27 March 2025. Legal headers and body content use the Navbar container (1280px maximum with 32px side padding, 16px at 640px and below). Body text is left-aligned, capped at 820px and preserves line breaks. **Never link them from the navbar, footer or anywhere, and never redirect to them.** The list is documented in `lib/routes.js` (`hiddenLegalPaths`).

## 5c. Responsive rules
Breakpoints: `max-[900px]` = tablet/mobile layout, `max-[640px]` = small phones. Use `svh` (not `vh`) for full-screen sections. CSS switches between desktop and mobile layouts for apps and testimonials. Neither mobile section pins to the viewport.

## 6. Status
Done: structure, Hero, Marquee, Apps stack, Stats, About, Testimonials stage, Contact section, Footer, starter pages (`/apps`, `/apps/[slug]`, `/contact`, `/privacy-policy`).
Verified with `npm run build` and `npm run lint` (clean). Not yet visually QA'd in a browser by the AI; check spacing at 1440px and mobile.

## 7. TODO / next
- Replace CSS phone screens with real app screenshots (`public/images/apps/*`) if desired.
- Confirm the FormSubmit activation email for the recipient on first use and verify delivery.
- Privacy policy text; SEO/OG image; analytics.
- Mobile polish pass; optional page-load intro animation; optional nav scroll-spy.

## 8. How to continue
```bash
npm install && npm run dev   # http://localhost:3000
npm run build && npm run lint
```
When adding a section: create `features/<name>/{components,data,index.js}`, put copy in data, give it its own background colour from the palette, add at least one motion detail, export via `index.js`, then add it to `HomePage.js`.