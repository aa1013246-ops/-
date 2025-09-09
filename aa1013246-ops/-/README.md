# GBRKW Clone (Next.js + Tailwind + i18n)

Tech stack: Next.js (App Router), TypeScript, Tailwind CSS, next-intl.

Default locale is Arabic (RTL) with English (LTR) under `/ar` and `/en`.

## Development

- bun install
- bun run dev

## i18n
- Locale routes: `/ar`, `/en` (Arabic is default via middleware)
- Translations in `locales/ar.json` and `locales/en.json`
- Language switcher preserves the path

## Floating Action Buttons
- WhatsApp: `https://wa.me/96566023227`
- Call: `tel:+96566023227`
- Rendered globally with safe-area insets and focus rings

## Contact page
- Map button opens Google Maps: https://maps.app.goo.gl/c92hE7sp38ggkAEZA

## SEO / Maps readiness
- Titles, descriptions, Open Graph, and i18n alternates added per locale
- `next-sitemap` generates `sitemap.xml` and `robots.txt` on build (set `NEXT_PUBLIC_SITE_URL`)
- LocalBusiness JSON‑LD injected with phone, social links, and Google Maps URL
- Image optimization via `next/image`, fonts preloaded with `next/font`

### Needed from client for Google Maps ranking (GMB)
- Exact business address (street, building, floor) and city
- Opening hours
- Business categories (e.g., Recruitment agency)
- Photos (exterior/interior/brand) and logo source of truth
- Short business description in AR/EN (≤ 750 chars)

Add the above to `components/StructuredData.tsx` and footer once confirmed.

## Deployment (Vercel)
1. Set `NEXT_PUBLIC_SITE_URL` to the production domain
2. `bun run build` (generates sitemap/robots)
3. Connect repo to Vercel and deploy
