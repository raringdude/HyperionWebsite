# Hyperion Residential Group — Website

A redesign of hyperionresidentialgroup.com in a luxury editorial style.
Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Structure

```
app/
  layout.tsx         Root layout, fonts, header/footer
  page.tsx           Home
  about/page.tsx
  services/page.tsx
  properties/page.tsx
  contact/page.tsx   The page you originally asked about
  globals.css
components/
  Header.tsx         Sticky nav with mobile drawer
  Footer.tsx
  Container.tsx      Max-width wrapper
  SectionHeading.tsx
  ContactForm.tsx    Client form (submission is a stub)
lib/
  site.ts            All copy, nav, contact info — edit here to rebrand
```

## Design system

- **Colors** (tailwind.config.ts): `ivory #FAF7F2`, `ink #141414`, `bronze #9C7A3C`, `taupe #8B7D6B`, `stone #E8E2D5`
- **Type**: Playfair Display (display serif) + Inter (body sans), loaded via `next/font`
- **Voice**: quiet, considered, editorial

## What's placeholder

The live Wix site renders content client-side, so nothing could be scraped.
Everything below is placeholder you'll want to replace with real content:

- Company copy, stats (15+ years, 240 residences, etc.), team names, principles
- Contact info in `lib/site.ts` (phone, email, address, hours)
- Property listings in `app/properties/page.tsx`
- The map in `app/contact/page.tsx` is a gradient placeholder — drop in Google Maps / Mapbox
- `ContactForm.tsx` currently just simulates a submission — wire it to Resend, Formspree, or a Next.js route handler

## Rebranding checklist

1. Edit `lib/site.ts` — name, contact details, nav
2. Edit colors in `tailwind.config.ts` if the brand palette differs
3. Swap fonts in `app/layout.tsx` (`next/font/google`)
4. Replace placeholder copy on each page
5. Add real property photos to `app/properties/page.tsx`
6. Wire up `ContactForm.tsx` submission
