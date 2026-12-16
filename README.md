# FutureCraft Apps – Website

Next.js (App Router) + JavaScript + Tailwind CSS, feature-based architecture.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Architecture

```
src/
├── app/          Routing only. Pages are thin and just render a feature.
├── features/     Self-contained features: components + data + index.js (public API)
│   ├── home/         Home page sections and content (data/home.content.js)
│   ├── apps/         Stacking app panels (AppsStack), phone mockups, apps list (data/apps.js)
│   ├── about/        About Us section (data/about.content.js)
│   ├── testimonials/ Scroll-driven testimonial stage, cards, data
│   └── contact/      Contact form
├── components/   Shared only: layout/ (Navbar, Footer), ui/, motion/ (Reveal, Marquee, CountUp, Tilt)
├── config/       site.js (name, email, links), navigation.js
├── styles/       tokens.css (colors: single source of truth), animations.css
├── hooks/        useInView, useScrollProgress
└── lib/          routes, icons, seo
```

### Rules
1. Pages in `src/app` stay thin. They import from a feature's `index.js`.
2. Features never import another feature's internals, only its `index.js`.
3. `components/` has no feature-specific content.
4. Copy and lists live in `data/` files, not in JSX.
5. Colors and fonts: edit `src/styles/tokens.css` (Tailwind reads those CSS variables).

### Adding a new app
Add an object to `src/features/apps/data/apps.js`. It appears on the home page and `/apps` automatically.

### TODO
- Add the Google Play URL in `src/config/site.js`.
- Replace the drawn phone screen in the hero with real app screenshots (`public/images/apps/*`).
