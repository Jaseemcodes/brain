# Brain On Rent — Website Handover

Marketing website for **Brain On Rent** (Financial · Legal · Liaisoning Advisors).
Dark theme, motion-heavy ("video-like") home page, all pages from the client's sitemap.

## Stack

- **Next.js 16.5** (App Router, Turbopack, `cacheComponents` + Partial Prefetching on — see `next.config.ts`)
- **React 19**, **TypeScript**
- **Tailwind CSS v4** (theme tokens in `src/app/globals.css`, no `tailwind.config`)
- **motion** v15 (`motion/react`) for all animation
- Fonts: Sora (headings) + Inter (body) via `next/font/google`

> Next 16 has breaking changes vs older Next versions. Read `AGENTS.md` and the docs bundled in
> `node_modules/next/dist/docs/` before changing routing/caching code.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (passes: 23 static pages)
npm start        # serve the production build
npm run lint
```

## Where things are

| What | File |
|---|---|
| **All site copy** (services, sub-services, industries, insights, nav, contact details) | `src/lib/site.ts` |
| Colours / theme tokens / keyframes | `src/app/globals.css` |
| Root layout (fonts, preloader, header, footer, metadata) | `src/app/layout.tsx` |
| Home page composition | `src/app/page.tsx` |
| Logo preloader (runs before the site, once per tab) | `src/components/Intro.tsx` |
| Hero (text, buttons, 4-point strip) | `src/components/HomeHero.tsx` |
| Brain stage — hover/tap releases FINANCE / LEGAL / LIAISONING tabs | `src/components/BrainNavigator.tsx` |
| Animated trust numbers (30+, 1000+, 3000+) | `src/components/TrustStats.tsx` |
| "Our Expertise" 5 cards + SVG illustrations | `src/components/ExpertiseCards.tsx` |
| Scroll-pinned 5-scene story | `src/components/StoryScenes.tsx` |
| Header (mega menu, search overlay, mobile menu) | `src/components/Header.tsx` |
| Footer + legal disclaimer | `src/components/Footer.tsx` |
| Shared bits (PageHero, Reveal, Section, CtaBand) | `src/components/ui.tsx` |
| Pillar overview + service detail templates | `src/components/ServiceViews.tsx` |
| Contact form (client-side only, see TODO) | `src/components/ContactForm.tsx` |

## Routes

```
/                                   home
/about
/financial-advisory                 + /corporate-funding /project-finance /structured-finance /debt-restructuring /working-capital
/legal-corporate                    + /nclt-advisory /ibc-insolvency /corporate-restructuring /commercial-disputes
/corporate-liaisoning
/strategic-advisory
/industries
/insights
/contact
```

Sub-service pages are generated from `pillars[].children` in `src/lib/site.ts` via `generateStaticParams`
(`src/app/financial-advisory/[slug]/page.tsx`, `src/app/legal-corporate/[slug]/page.tsx`).
Add a sub-service by adding an object there — no new file needed.

## Brand assets (`public/brand/`)

| File | Use |
|---|---|
| `brain-on-rent-logo.png` | Original logo as supplied (black background) |
| `logo-wide.png` / `emblem.png` | Tight crops of the original logo |
| `logo-wide-alpha.png` / `emblem-alpha.png` | Same artwork, black backdrop converted to transparency (used in header + preloader) |
| `brain.png` | Client-supplied polygon brain for the hero (**only 340×252 px**) |

## Motion & accessibility notes

- Preloader: plays once per browser tab (`sessionStorage` key `bor-intro`); an inline script in
  `layout.tsx` hides it instantly on repeat views. Waits for `window.load`, min 3 s, max 5.5 s. Esc / "Skip intro" closes it.
- Hero entrance waits for the `bor:intro-done` window event fired by the preloader.
- `prefers-reduced-motion`: preloader is skipped, story scenes render as static cards, counters jump to final values,
  CSS animations are disabled (`globals.css`).
- Animations use transform/opacity only, for smooth playback on low-end phones. Checked at 1440px and 375px, with no horizontal scroll.

## Pending before launch (TODO)

1. **Contact details** — `site.contact` in `src/lib/site.ts` is empty (phone, WhatsApp, email, address). Empty values are hidden.
2. **Contact form backend** — `src/components/ContactForm.tsx` has no endpoint. It opens a `mailto:` if an email is set,
   otherwise shows a "not connected" message. Hook it to an email service / CRM / server action.
3. **Higher-resolution brain image** — replace `public/brand/brain.png` (keep the name or update `BrainNavigator.tsx`).
4. **Expertise card images** — the client mockup has 3D renders (towers, scales, NCLT, Parliament, chess). The site
   currently uses simple SVG illustrations in `ExpertiseCards.tsx`; swap in the real images when available.
5. **Insights** — topics show "Coming soon"; no articles or CMS yet.
6. **Copy review** — all text is original placeholder copy written for the client; get it approved. Stats (30+, 1000+, 3000+)
   are the client's own figures.
7. **SEO** — add domain, `metadataBase`, OG images, sitemap.xml and robots.txt once the domain is known.

## Included chat

`chat-transcript/` holds the export of the build conversation (requirements, decisions, screenshots), for context.
