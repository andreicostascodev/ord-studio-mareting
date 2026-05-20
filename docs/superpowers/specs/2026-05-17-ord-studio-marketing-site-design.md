# ORD Studio Marketing Site — Design Spec
**Date:** 2026-05-17  
**Status:** Approved  
**Location:** `Downloads/ord-studio-next/`

---

## Overview

Single-page marketing site for ORD Studio — a 2-person digital agency in Chișinău, Moldova (Andrei Costasco, web developer + unnamed designer colleague). Audience: SaaS founders and small businesses. Personality: opinionated, confident, editorial (Linear / Vercel / Stripe Press aesthetic). No prices anywhere.

---

## Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`)
- **Base components:** shadcn/ui (`button`, `card`, `separator`, `accordion`, `sheet`, `tabs`)
- **Premium components:** Magic UI (marquee, animated-beam, bento-grid) + Aceternity UI (text-generate-effect) — sourced via registry pull (Approach A)
- **Animation:** Framer Motion (explicit dep, used by Aceternity + theme toggle)
- **Fonts:** `next/font/google` — Montserrat (400/500/600/700), Fira Code (400/500); Cormorant Garamond + Georgia loaded only for marquee/accent spans
- **Theme:** next-themes (wrapped — never imported directly outside wrapper)
- **Deploy target:** Vercel

---

## Design Tokens (globals.css @theme)

Grayscale palette — no colorful accents added. Personality comes from typography, spacing, animation, copy.

```css
:root {
  --background: #f0f0f0; --foreground: #333333;
  --card: #f5f5f5; --card-foreground: #333333;
  --primary: #606060; --primary-foreground: #ffffff;
  --secondary: #e0e0e0; --secondary-foreground: #333333;
  --muted: #d9d9d9; --muted-foreground: #666666;
  --accent: #c0c0c0; --accent-foreground: #333333;
  --border: #d0d0d0; --ring: #606060; --radius: 0.35rem;
  --font-sans: "Montserrat", sans-serif;
  --font-mono: "Fira Code", monospace;
  --font-serif: Georgia, serif;
}
.dark {
  --background: #1a1a1a; --foreground: #d9d9d9;
  --card: #202020; --card-foreground: #d9d9d9;
  --primary: #a0a0a0; --primary-foreground: #1a1a1a;
  --secondary: #303030; --secondary-foreground: #d9d9d9;
  --muted: #2a2a2a; --muted-foreground: #808080;
  --accent: #404040; --accent-foreground: #d9d9d9;
  --border: #353535; --ring: #a0a0a0;
}
```

---

## File Structure

```
ord-studio-next/
├── app/
│   ├── layout.tsx              # fonts, metadata, JSON-LD, ThemeProvider
│   ├── page.tsx                # section composition
│   └── globals.css             # @theme tokens, @import "tailwindcss"
├── components/
│   ├── ui/                     # shadcn + pulled registry components
│   │   ├── button.tsx          # shadcn
│   │   ├── card.tsx            # shadcn
│   │   ├── separator.tsx       # shadcn
│   │   ├── accordion.tsx       # shadcn
│   │   ├── sheet.tsx           # shadcn
│   │   ├── marquee.tsx         # Magic UI registry pull
│   │   ├── animated-beam.tsx   # Magic UI registry pull
│   │   ├── bento-grid.tsx      # Magic UI registry pull
│   │   └── text-generate-effect.tsx  # Aceternity registry pull
│   ├── sections/
│   │   ├── nav.tsx
│   │   ├── hero.tsx
│   │   ├── marquee-section.tsx
│   │   ├── services.tsx
│   │   ├── recent-work.tsx
│   │   ├── how-it-works.tsx
│   │   ├── bonuses.tsx
│   │   ├── team.tsx
│   │   ├── faq.tsx
│   │   ├── final-cta.tsx
│   │   └── footer.tsx
│   ├── browser-mockup.tsx      # CSS-only browser frame
│   ├── theme-provider.tsx      # wraps next-themes ThemeProvider
│   └── theme-toggle.tsx        # custom sun/moon morph, Framer Motion
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── llms.txt
└── README.md
```

---

## Sections (in order)

### 1. Nav
- Wordmark: "ORD STUDIO" — Montserrat 700, letter-spacing 0.15em, 14px
- Desktop right: Work · Services · Team anchor links (muted, hover→foreground) + theme toggle + "Book a call" button → `https://cal.com/ord-studio`
- Mobile: shadcn Sheet from right
- Scroll behavior: transparent → `backdrop-blur-md bg-background/70` + border-b after 60px

### 2. Hero
- Full viewport height, max-width 1280px centered
- Eyebrow (mono, muted): `// Web development studio · Chișinău, Moldova`
- H1 (Aceternity text-generate-effect): "We build the kind of websites that **people remember**." — "people remember" in `<span>` as Georgia italic with CSS aurora shimmer (not Magic UI aurora-text; canvas conflicts with grayscale palette)
- Subhead (1.125rem, muted-foreground, max-60ch): "ORD Studio is a small team — a developer and a designer — building production sites for founders who care about how their work lands."
- CTA row: primary "Start a project" + ghost "See our work" — hover: scale(1.02) + shadow
- Badge (mono): `// Currently booking: June 2026` — month animates in a 4-second fade-cycle (June → July → August → loop) using Framer Motion `AnimatePresence`
- Background: Magic UI dot-pattern with mask-gradient fading toward edges

### 3. Marquee
- Eyebrow: `// 01 ── In good company`
- Magic UI marquee, infinite scroll left
- 8 slots with mixed typography:
  - `detangler.co.uk` — Cormorant Garamond italic
  - `Your brand →` — Montserrat 700
  - `next launch` — Fira Code lowercase
  - `in production` — Georgia italic
  - `coming soon` — Montserrat 400, muted
  - `[your name here]` — Montserrat 500, tracked
  - `TBD` — Fira Code, very muted
  - `→ your studio` — Cormorant Garamond, regular
- Below: single muted line about Detangler

### 4. Services
- Eyebrow: `// 02 ── What we build`
- H2 (Georgia italic, 48–64px): "Three things, done with intent."
- Layout: vertical stacked cards, each ~80vh desktop, scroll-reveal parallax
- Each card: mono index 01/02/03 (Fira Code 96px, 0.05 opacity background); service name Montserrat 700 32px; Georgia italic tagline; 60-80 word paragraph; deliverables list prefixed `→` in Fira Code; "Includes free" badge bottom-right
- Services: (1) SaaS Marketing Sites, (2) WordPress Migrations, (3) UI/UX & Visual Identity
- Full copy per spec

### 5. Recent Work
- Eyebrow: `// 03 ── Recent work`
- H2: "What live work looks like for us."
- CSS-only browser mockup (3 dots + URL bar "detangler.co.uk") + screenshot placeholder
- Case study: detangler.co.uk — WordPress migration + payment infra, 2026
- Link: "Visit detangler.co.uk →" (new tab)
- Caption (mono): `// Live since April 2026 · No downtime`

### 6. How It Works
- Eyebrow: `// 04 ── Process`
- H2: "From first message to live site, in seven to fourteen days."
- Magic UI animated-beam connecting 4 stages: Consult → Proposal → Build → Launch + support
- Horizontal desktop, vertical mobile
- **Fallback:** if animated-beam glitches on mobile after 2 render attempts, fall back to static vertical dashed `border-l` between stages — implemented via error boundary or mobile CSS override
- Full copy per spec

### 7. Bonuses
- Eyebrow: `// 05 ── Included with every project`
- H2: "Things we throw in, because skipping them feels lazy."
- Magic UI bento-grid: 1 large card + 3 small cards; each has `FREE` monospace badge
- Cards: 30-day support (large), SEO audit, Stripe payment audit, AI visibility setup

### 8. Team
- Eyebrow: `// 06 ── Who you're working with`
- H2: "Two people. No middle layer."
- Two large cards side-by-side (stack mobile)
- Card 1: Andrei Costasco — `web developer · founder` — bio + LinkedIn + GitHub
- Card 2: `[TODO: coleg's real name and bio]` — marked with comment `{/* TODO: replace with real name, bio, LinkedIn, Behance/Dribbble */}`
- Photo placeholders: 160px square, --muted bg, rounded --radius

### 9. FAQ
- Eyebrow: `// 07 ── Questions we get`
- shadcn Accordion, 5 items
- Full Q&A per spec (thoughtful 3-sentence answers)

### 10. Final CTA
- Eyebrow: `// Let's talk`
- H2 (Georgia italic): "If you've read this far, you should probably book the call."
- Subhead, single primary button → `https://cal.com/ord-studio`
- Mono small: "Or write directly to hello@ord.studio"

### 11. Footer
- Minimal, 2-col desktop / stacked mobile
- Left: wordmark + mono tagline + © 2026
- Right: email + LinkedIn links + GitHub placeholder

---

## Theme Toggle
- Install: `next-themes`
- Wrapper: `components/theme-provider.tsx` — only file that imports from `next-themes`
- Toggle: `components/theme-toggle.tsx` — sun/moon icon morph via Framer Motion `layoutId` animation
- On mount: reads `localStorage.theme`, falls back to `prefers-color-scheme`
- Persists to `localStorage` on click

---

## Animations & Interaction Rules
- `prefers-reduced-motion` respected — all motion disabled via `@media (prefers-reduced-motion: reduce)` + Framer Motion `useReducedMotion()`
- Below-the-fold animations lazy-loaded via `dynamic()` with `{ ssr: false }` where needed
- Scroll-reveal for service cards: Framer Motion `useInView` with `once: true`
- Month badge cycle: `AnimatePresence` with 4s interval, fade in/out
- No autoplay video, no 3D, no overdone particles

---

## SEO & Metadata (app/layout.tsx)
- Title: "ORD Studio — Web development & design studio in Chișinău"
- Description: "Two-person studio building production websites for SaaS founders and small businesses. WordPress migrations, marketing sites, brand identity. Based in Chișinău, Moldova."
- OG image: `TODO: replace with real OG image URL`
- Twitter card: `summary_large_image`
- JSON-LD: Organization + Person (Andrei Costasco) + Person (TBD)
- Locale: `en_US` (consider `en_GB` given UK client base)

## Public Files
- `robots.txt` — allow all; explicit allow for GPTBot, ClaudeBot, PerplexityBot, Google-Extended, anthropic-ai
- `sitemap.xml` — single homepage URL
- `llms.txt` — structured markdown: ORD Studio services, ideal client, contact

---

## Confirmed Adjustments (from design review)
1. **No number-ticker** — removed entirely
2. **Month badge animation** — fade-cycle June → July → August → loop (4s, Framer Motion AnimatePresence)
3. **animated-beam mobile fallback** — static dashed `border-l` if glitchy after 2 attempts
4. **Marquee typography** — mix Montserrat (weights), Cormorant Garamond italic, Fira Code lowercase, Georgia italic across 8 slots

---

## TODO Placeholders (to fill manually after build)
1. Coleg's real name, bio, LinkedIn, Behance/Dribbble
2. Andrei's LinkedIn URL
3. Real Cal.com link (currently `https://cal.com/ord-studio`)
4. OG image URL
5. Screenshot of detangler.co.uk hero section (for browser mockup)
6. GitHub org URL (currently `github.com/ord-studio`)
