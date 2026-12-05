# xosting.net — Marketing Site

[![CI](https://github.com/shamshodbekdev/xosting-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/shamshodbekdev/xosting-v2/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

The public website of **xosting.net**, a web hosting and domain provider in Uzbekistan.
It presents hosting plans, domain search, the ISPmanager control panel and the payment
methods customers can use, in four languages.

**Live:** [xosting.net](https://xosting.net)

## Features

- **Four locales:** Uzbek (Latin, default at `/`), Uzbek (Cyrillic), English and Russian
  via `next-intl`. Uzbek is always the default; the browser language never triggers a redirect.
- **Localized SEO:** per-locale metadata, `hreflang` alternates, generated Open Graph
  images (`opengraph-image.tsx`), `sitemap.xml` and `robots.txt`.
- **Page sections:** hero with an ISPmanager 6 panel preview, domain search, pricing,
  features, payment methods (Click, Payme, Paynet, Uzcard, Humo, Visa, Mastercard and others),
  Telegram bot integration with a code window, tech stack, testimonials, FAQ and CTA.
- **Motion that respects users:** Framer Motion reveals, spotlight cards and an aurora
  background, all disabled under `prefers-reduced-motion`.
- **Live chat widget** linking to Telegram support.
- **Single source of truth** for contact details, URLs and the panel host in
  [`src/lib/site.ts`](src/lib/site.ts).
- **Catch-all 404** per locale, so unknown paths render a translated not-found page.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 |
| i18n | next-intl 4 |
| Animation | Framer Motion |
| Icons | Lucide + custom brand SVGs |
| Quality | ESLint (`eslint-config-next`), CI on every push |

## Getting started

Requires Node.js 20 or later.

```bash
npm ci
npm run dev        # http://localhost:3000
```

| Script | Description |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Project structure

```
.
├── messages/               # Translations: uz.json, uz-cyrl.json, en.json, ru.json
├── public/                 # Logos, favicons, payment and avatar images
└── src/
    ├── app/
    │   ├── [locale]/       # Localized layout, page, OG image, not-found
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── layout/         # Navbar, Footer
    │   ├── sections/       # Hero, Pricing, DomainSearch, IspPanel, Payments, FAQ, …
    │   └── ui/             # Button, Reveal, SpotlightCard, LanguageSwitcher, LiveChat, …
    ├── i18n/               # Routing, request config, typed navigation helpers
    ├── lib/                # Site config, brand icons, utilities
    └── proxy.ts            # Locale routing (Next.js 16 proxy)
```

## Adding a translation

1. Add the key to every file in `messages/`. Message keys are typed from
   `messages/uz.json` (see `src/global.d.ts`), so referencing a key that does not
   exist there fails the type check.
2. Use it with `useTranslations("Section")` in client components or
   `getTranslations` in server components.

## Related repositories

| Repository | Purpose |
|---|---|
| [xosting-backend](https://github.com/shamshodbekdev/xosting-backend) | Microservices backend (Go, Django, FastAPI) |
| [auth-xosting](https://github.com/shamshodbekdev/auth-xosting) | Sign-in and registration ([auth.xosting.net](https://auth.xosting.net)) |
| my-xosting | Customer dashboard ([my.xosting.net](https://my.xosting.net)) |
| admin-xosting | Staff back office |

## Themes

Light is the default; dark is optional. `<html data-theme="light|dark">` is set before the first
paint from the `xosting-theme` cookie (domain `.xosting.net`), the same cookie that
auth.xosting.net and my.xosting.net read, so one choice applies to every site. The navbar
button changes it.

Components use only semantic tokens from `src/app/globals.css`:

| Token | Use |
|---|---|
| `ink-950` / `ink-900` / `ink-800` | page, section and raised surfaces |
| `fg`, `fg-muted`, `fg-subtle`, `fg-faint` | text levels (all meet WCAG AA) |
| `line`, `line-strong` | hairlines and borders |
| `card`, `card-strong` | quiet fills |

Put `data-theme="dark"` on an element to keep it dark inside the light page (the code window
does). Nothing animates on its own: no blur filters, no infinite animations, no motion
library. Keep it that way.
