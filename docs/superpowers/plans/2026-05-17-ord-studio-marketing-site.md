# ORD Studio Marketing Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-grade Next.js 15 single-page marketing site for ORD Studio at `C:/Users/ASUS/Downloads/ord-studio-next/`.

**Architecture:** App Router SPA with 11 section components. Tailwind v4 CSS-first config with `@theme inline`. Premium animation components (Magic UI, Aceternity) pulled as owned source into `components/ui/`. Client interactivity isolated to leaf components; all sections are server components by default.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui, Magic UI, Aceternity UI, Framer Motion, next-themes, pnpm

---

## File Map

```
Downloads/ord-studio-next/
├── app/
│   ├── globals.css                        CREATE — Tailwind v4 @theme + CSS vars
│   ├── layout.tsx                         CREATE — fonts, metadata, JSON-LD, ThemeProvider
│   └── page.tsx                           CREATE — section composition
├── components/
│   ├── ui/
│   │   ├── button.tsx                     shadcn pull
│   │   ├── card.tsx                       shadcn pull
│   │   ├── separator.tsx                  shadcn pull
│   │   ├── accordion.tsx                  shadcn pull
│   │   ├── sheet.tsx                      shadcn pull
│   │   ├── marquee.tsx                    Magic UI pull
│   │   ├── animated-beam.tsx              Magic UI pull
│   │   ├── bento-grid.tsx                 Magic UI pull
│   │   ├── dot-pattern.tsx                Magic UI pull
│   │   └── text-generate-effect.tsx       Aceternity pull → hand-modified
│   ├── sections/
│   │   ├── nav.tsx                        CREATE
│   │   ├── hero.tsx                       CREATE
│   │   ├── marquee-section.tsx            CREATE
│   │   ├── services.tsx                   CREATE
│   │   ├── recent-work.tsx                CREATE
│   │   ├── how-it-works.tsx               CREATE
│   │   ├── bonuses.tsx                    CREATE
│   │   ├── team.tsx                       CREATE
│   │   ├── faq.tsx                        CREATE
│   │   ├── final-cta.tsx                  CREATE
│   │   └── footer.tsx                     CREATE
│   ├── browser-mockup.tsx                 CREATE
│   ├── theme-provider.tsx                 CREATE
│   └── theme-toggle.tsx                   CREATE
├── lib/
│   └── utils.ts                           shadcn init generates
├── public/
│   ├── robots.txt                         CREATE
│   ├── sitemap.xml                        CREATE
│   └── llms.txt                           CREATE
└── README.md                              CREATE
```

---

### Task 1: Scaffold project and install dependencies

**Files:**
- Create: entire `Downloads/ord-studio-next/` project

- [ ] **Step 1: Run create-next-app** (the docs/ directory already exists; accept the "directory not empty" prompt)

```powershell
cd "C:\Users\ASUS\Downloads"
pnpm create next-app@latest ord-studio-next --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

When prompted about the existing directory, confirm to proceed. For all other prompts: use defaults (ESLint yes, no src dir, App Router yes).

- [ ] **Step 2: Install runtime dependencies**

```powershell
cd "C:\Users\ASUS\Downloads\ord-studio-next"
pnpm add framer-motion next-themes
```

- [ ] **Step 3: Verify Tailwind v4**

```powershell
pnpm list tailwindcss
```

Expected output contains `tailwindcss 4.x.x`. If it shows `3.x.x`, run:

```powershell
pnpm add tailwindcss@next @tailwindcss/postcss@next
```

- [ ] **Step 4: Initialize git and commit scaffold**

```powershell
git init
git add -A
git commit -m "chore: scaffold Next.js 15 + framer-motion + next-themes"
```

---

### Task 2: Configure Tailwind v4, global styles, and fonts

**Files:**
- Modify: `app/globals.css`
- Modify: `postcss.config.mjs`

- [ ] **Step 1: Verify postcss config uses @tailwindcss/postcss**

Read `postcss.config.mjs`. It should contain `"@tailwindcss/postcss": {}`. If it still shows `tailwindcss: {}`, replace with:

```js
// postcss.config.mjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}
export default config
```

- [ ] **Step 2: Replace globals.css with full Tailwind v4 + design tokens**

```css
/* app/globals.css */
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--border);
  --color-ring: var(--ring);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --font-sans: var(--font-montserrat), "Montserrat", sans-serif;
  --font-mono: var(--font-fira-code), "Fira Code", monospace;
  --font-serif: var(--font-cormorant), Georgia, serif;
}

:root {
  --background: #f0f0f0;
  --foreground: #333333;
  --card: #f5f5f5;
  --card-foreground: #333333;
  --primary: #606060;
  --primary-foreground: #ffffff;
  --secondary: #e0e0e0;
  --secondary-foreground: #333333;
  --muted: #d9d9d9;
  --muted-foreground: #666666;
  --accent: #c0c0c0;
  --accent-foreground: #333333;
  --border: #d0d0d0;
  --ring: #606060;
  --radius: 0.35rem;
}

.dark {
  --background: #1a1a1a;
  --foreground: #d9d9d9;
  --card: #202020;
  --card-foreground: #d9d9d9;
  --primary: #a0a0a0;
  --primary-foreground: #1a1a1a;
  --secondary: #303030;
  --secondary-foreground: #d9d9d9;
  --muted: #2a2a2a;
  --muted-foreground: #808080;
  --accent: #404040;
  --accent-foreground: #d9d9d9;
  --border: #353535;
  --ring: #a0a0a0;
}

* {
  border-color: var(--border);
}

body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

.aurora-text {
  background: linear-gradient(
    90deg,
    var(--foreground) 0%,
    var(--muted-foreground) 30%,
    var(--foreground) 60%,
    var(--muted-foreground) 85%,
    var(--foreground) 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: aurora-shimmer 4s linear infinite;
}

@keyframes aurora-shimmer {
  to {
    background-position: 200% center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aurora-text {
    animation: none;
    -webkit-text-fill-color: var(--foreground);
    background: none;
  }
}
```

- [ ] **Step 3: Commit**

```powershell
git add app/globals.css postcss.config.mjs
git commit -m "chore: configure Tailwind v4 CSS-first + design tokens"
```

---

### Task 3: shadcn/ui init and component pull

**Files:**
- Create: `components.json`, `lib/utils.ts`, pulled component files

- [ ] **Step 1: Run shadcn init**

```powershell
pnpm dlx shadcn@latest init
```

When prompted:
- Style: Default
- Base color: Neutral
- CSS variables: Yes

This generates `components.json` and `lib/utils.ts`.

- [ ] **Step 2: Pull shadcn components**

```powershell
pnpm dlx shadcn@latest add button card separator accordion sheet
```

- [ ] **Step 3: Commit**

```powershell
git add -A
git commit -m "chore: add shadcn/ui components"
```

---

### Task 4: Pull Magic UI and Aceternity components

**Files:**
- Create: `components/ui/marquee.tsx`, `components/ui/animated-beam.tsx`, `components/ui/bento-grid.tsx`, `components/ui/dot-pattern.tsx`, `components/ui/text-generate-effect.tsx`

- [ ] **Step 1: Pull Magic UI components**

```powershell
pnpm dlx magicui-cli@latest add marquee
pnpm dlx magicui-cli@latest add animated-beam
pnpm dlx magicui-cli@latest add bento-grid
pnpm dlx magicui-cli@latest add dot-pattern
```

If `magicui-cli` is unavailable, manually create the components in Steps 2–5.

- [ ] **Step 2: If magicui-cli fails — create marquee.tsx manually**

```tsx
// components/ui/marquee.tsx
"use client"
import { cn } from "@/lib/utils"

interface MarqueeProps {
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
  children?: React.ReactNode
  vertical?: boolean
  repeat?: number
}

export function Marquee({
  className,
  reverse,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className,
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={cn("flex shrink-0 justify-around [gap:var(--gap)]", {
              "animate-marquee flex-row": !vertical,
              "animate-marquee-vertical flex-col": vertical,
              "group-hover:[animation-play-state:paused]": pauseOnHover,
              "[animation-direction:reverse]": reverse,
            })}
          >
            {children}
          </div>
        ))}
    </div>
  )
}
```

Add to `app/globals.css`:

```css
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% - var(--gap))); }
}
@keyframes marquee-vertical {
  from { transform: translateY(0); }
  to { transform: translateY(calc(-100% - var(--gap))); }
}
.animate-marquee {
  animation: marquee var(--duration) linear infinite;
}
.animate-marquee-vertical {
  animation: marquee-vertical var(--duration) linear infinite;
}
```

- [ ] **Step 3: If magicui-cli fails — create animated-beam.tsx manually**

```tsx
// components/ui/animated-beam.tsx
"use client"
import { RefObject, useEffect, useId, useState } from "react"
import { motion } from "framer-motion"

interface AnimatedBeamProps {
  className?: string
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
  curvature?: number
  reverse?: boolean
  duration?: number
  delay?: number
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  gradientStartColor?: string
  gradientStopColor?: string
  startXOffset?: number
  startYOffset?: number
  endXOffset?: number
  endYOffset?: number
}

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 2,
  delay = 0,
  pathColor = "var(--border)",
  pathWidth = 2,
  pathOpacity = 0.2,
  gradientStartColor = "var(--primary)",
  gradientStopColor = "var(--muted-foreground)",
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
}: AnimatedBeamProps) {
  const id = useId()
  const [pathD, setPathD] = useState("")
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updatePath = () => {
      if (containerRef.current && fromRef.current && toRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const fromRect = fromRef.current.getBoundingClientRect()
        const toRect = toRef.current.getBoundingClientRect()

        const svgW = containerRect.width
        const svgH = containerRect.height
        setSvgDimensions({ width: svgW, height: svgH })

        const startX = fromRect.left - containerRect.left + fromRect.width / 2 + startXOffset
        const startY = fromRect.top - containerRect.top + fromRect.height / 2 + startYOffset
        const endX = toRect.left - containerRect.left + toRect.width / 2 + endXOffset
        const endY = toRect.top - containerRect.top + toRect.height / 2 + endYOffset

        const controlY = startY - curvature
        const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
        setPathD(d)
      }
    }

    const resizeObserver = new ResizeObserver(updatePath)
    if (containerRef.current) resizeObserver.observe(containerRef.current)
    updatePath()
    return () => resizeObserver.disconnect()
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset])

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute left-0 top-0 transform-gpu stroke-2 ${className ?? ""}`}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <defs>
        <linearGradient
          id={`${id}-grad`}
          gradientUnits="userSpaceOnUse"
          x1={reverse ? "100%" : "0%"}
          x2={reverse ? "0%" : "100%"}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" offset="0%" />
          <stop stopColor={gradientStartColor} offset="30%" />
          <stop stopColor={gradientStopColor} offset="70%" />
          <stop stopColor={gradientStopColor} stopOpacity="0" offset="100%" />
        </linearGradient>
      </defs>
      <path d={pathD} stroke={pathColor} strokeWidth={pathWidth} strokeOpacity={pathOpacity} fill="none" />
      <motion.path
        d={pathD}
        stroke={`url(#${id}-grad)`}
        strokeWidth={pathWidth}
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, pathOffset: 1 }}
        animate={{ pathLength: 0.2, pathOffset: reverse ? 1 : 0 }}
        transition={{
          pathLength: { delay, duration, ease: "linear", repeat: Infinity },
          pathOffset: { delay, duration, ease: "linear", repeat: Infinity },
        }}
      />
    </svg>
  )
}
```

- [ ] **Step 4: If magicui-cli fails — create dot-pattern.tsx manually**

```tsx
// components/ui/dot-pattern.tsx
import { useId } from "react"
import { cn } from "@/lib/utils"

interface DotPatternProps {
  width?: number
  height?: number
  x?: number
  y?: number
  cx?: number
  cy?: number
  cr?: number
  className?: string
  [key: string]: unknown
}

export function DotPattern({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  className,
  ...props
}: DotPatternProps) {
  const id = useId()
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full fill-muted-foreground/20", className)}
      {...props}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse" x={x} y={y}>
          <circle id="pattern-circle" cx={cx} cy={cy} r={cr} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  )
}
```

- [ ] **Step 5: Create text-generate-effect.tsx (Aceternity, modified for this project)**

```tsx
// components/ui/text-generate-effect.tsx
"use client"
import { useEffect, useRef } from "react"
import { motion, stagger, useAnimate, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TextGenerateEffectProps {
  words: string
  className?: string
  filter?: boolean
  duration?: number
}

export function TextGenerateEffect({
  words,
  className,
  filter = true,
  duration = 0.5,
}: TextGenerateEffectProps) {
  const [scope, animate] = useAnimate()
  const shouldReduceMotion = useReducedMotion()
  const wordsArray = words.split(" ")

  useEffect(() => {
    if (shouldReduceMotion) {
      animate("span", { opacity: 1, filter: "blur(0px)" }, { duration: 0 })
      return
    }
    animate(
      "span",
      { opacity: 1, filter: filter ? "blur(0px)" : "none" },
      { duration, delay: stagger(0.08) }
    )
  }, [scope.current])

  return (
    <motion.div ref={scope}>
      {wordsArray.map((word, idx) => (
        <motion.span
          key={idx}
          className={cn("opacity-0", className)}
          style={filter ? { filter: "blur(4px)" } : undefined}
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.div>
  )
}
```

- [ ] **Step 6: Create bento-grid.tsx**

```tsx
// components/ui/bento-grid.tsx
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

export function BentoGrid({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-min", className)}>
      {children}
    </div>
  )
}

export function BentoCard({
  className,
  children,
  large = false,
}: {
  className?: string
  children: ReactNode
  large?: boolean
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-border bg-card p-6 flex flex-col gap-3",
        large && "md:col-span-2 md:row-span-2",
        className
      )}
    >
      {children}
    </div>
  )
}
```

- [ ] **Step 7: Commit**

```powershell
git add -A
git commit -m "chore: add Magic UI + Aceternity components to components/ui"
```

---

### Task 5: Theme provider and toggle

**Files:**
- Create: `components/theme-provider.tsx`
- Create: `components/theme-toggle.tsx`

- [ ] **Step 1: Create theme-provider.tsx**

```tsx
// components/theme-provider.tsx
"use client"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { type ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
```

- [ ] **Step 2: Create theme-toggle.tsx**

```tsx
// components/theme-toggle.tsx
"use client"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-9 h-9" aria-hidden />
  }

  const isDark = theme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-9 h-9 flex items-center justify-center rounded-[var(--radius-md)] text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.svg
            key="moon"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={shouldReduceMotion ? false : { opacity: 0, rotate: -90, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, rotate: 90, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </motion.svg>
        ) : (
          <motion.svg
            key="sun"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={shouldReduceMotion ? false : { opacity: 0, rotate: 90, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, rotate: -90, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </motion.svg>
        )}
      </AnimatePresence>
    </button>
  )
}
```

- [ ] **Step 3: Commit**

```powershell
git add components/theme-provider.tsx components/theme-toggle.tsx
git commit -m "feat: add theme provider and animated toggle"
```

---

### Task 6: Root layout with fonts, metadata, and JSON-LD

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace app/layout.tsx**

```tsx
// app/layout.tsx
import type { Metadata } from "next"
import { Montserrat, Fira_Code, Cormorant_Garamond } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
})

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-fira-code",
  display: "swap",
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
})

export const metadata: Metadata = {
  title: "ORD Studio — Web development & design studio in Chișinău",
  description:
    "Two-person studio building production websites for SaaS founders and small businesses. WordPress migrations, marketing sites, brand identity. Based in Chișinău, Moldova.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ORD Studio",
    title: "ORD Studio — Web development & design studio in Chișinău",
    description:
      "Two-person studio building production websites for SaaS founders and small businesses.",
    images: [
      {
        url: "https://ord.studio/og-image.jpg", // TODO: replace with real OG image URL
        width: 1200,
        height: 630,
        alt: "ORD Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ORD Studio — Web development & design studio in Chișinău",
    description: "Two-person studio building production websites for SaaS founders and small businesses.",
    images: ["https://ord.studio/og-image.jpg"], // TODO: replace with real OG image URL
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ord.studio/#org",
      name: "ORD Studio",
      url: "https://ord.studio",
      email: "hello@ord.studio",
      foundingLocation: {
        "@type": "Place",
        name: "Chișinău, Moldova",
      },
      sameAs: [
        "https://github.com/ord-studio", // TODO: real GitHub org URL
      ],
    },
    {
      "@type": "Person",
      "@id": "https://ord.studio/#andrei",
      name: "Andrei Costasco",
      jobTitle: "Web Developer & Co-founder",
      worksFor: { "@id": "https://ord.studio/#org" },
      sameAs: [
        "https://github.com/andreicostascodev",
        "https://linkedin.com/in/andrei-costasco", // TODO: real LinkedIn URL
      ],
    },
    {
      "@type": "Person",
      "@id": "https://ord.studio/#coleg",
      // TODO: fill in coleg's real name, LinkedIn, and Behance/Dribbble
      name: "TBD",
      jobTitle: "UI/UX & Brand Designer, Co-founder",
      worksFor: { "@id": "https://ord.studio/#org" },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${firaCode.variable} ${cormorantGaramond.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add app/layout.tsx
git commit -m "feat: add layout with fonts, metadata, JSON-LD schema"
```

---

### Task 7: Nav component

**Files:**
- Create: `components/sections/nav.tsx`

- [ ] **Step 1: Create nav.tsx**

```tsx
// components/sections/nav.tsx
"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Team" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="font-sans font-bold text-[14px] text-foreground tracking-[0.15em] hover:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          ORD STUDIO
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans font-medium text-[14px] text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            className="font-sans font-medium text-[14px] transition-transform hover:scale-[1.02]"
          >
            <a href="https://cal.com/ord-studio" target="_blank" rel="noopener noreferrer">
              Book a call
            </a>
          </Button>
        </div>

        {/* Mobile: sheet trigger */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-[var(--radius-md)] hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Open menu"
              >
                <span className="w-5 h-px bg-foreground block" />
                <span className="w-5 h-px bg-foreground block" />
                <span className="w-3 h-px bg-foreground block self-start" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 pt-16">
              <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-sans font-medium text-[18px] text-foreground hover:text-muted-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button asChild className="w-full mt-4 font-sans font-medium">
                  <a href="https://cal.com/ord-studio" target="_blank" rel="noopener noreferrer">
                    Book a call
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/nav.tsx
git commit -m "feat: add sticky nav with scroll behavior and mobile sheet"
```

---

### Task 8: Hero section

**Files:**
- Create: `components/sections/hero.tsx`

- [ ] **Step 1: Create hero.tsx**

```tsx
// components/sections/hero.tsx
"use client"
import { useEffect, useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { DotPattern } from "@/components/ui/dot-pattern"

const bookingMonths = ["June", "July", "August"]

export function Hero() {
  const [monthIdx, setMonthIdx] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return
    const id = setInterval(() => {
      setMonthIdx((i) => (i + 1) % bookingMonths.length)
    }, 4000)
    return () => clearInterval(id)
  }, [shouldReduceMotion])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background dot pattern */}
      <DotPattern
        className="[mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_80%)] opacity-50"
        width={20}
        height={20}
        cx={1}
        cy={1}
        cr={1}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 py-32 flex flex-col items-start gap-8 w-full">
        {/* Eyebrow */}
        <p className="font-mono text-sm text-muted-foreground tracking-wide">
          // Web development studio · Chișinău, Moldova
        </p>

        {/* H1 */}
        <h1 className="font-sans font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.08] max-w-3xl">
          <TextGenerateEffect
            words="We build the kind of websites that"
            className="inline"
            duration={0.4}
          />
          <span className="block font-serif italic aurora-text mt-1">
            people remember.
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-[1.125rem] text-muted-foreground max-w-[60ch] leading-relaxed">
          ORD Studio is a small team — a developer and a designer — building
          production sites for founders who care about how their work lands.
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <Button
            asChild
            size="lg"
            className="font-sans font-medium text-[15px] transition-all hover:scale-[1.02] hover:shadow-md"
          >
            <a href="#contact">Start a project</a>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="font-sans font-medium text-[15px] transition-all hover:scale-[1.02]"
          >
            <a href="#work">See our work</a>
          </Button>
        </div>

        {/* Booking badge */}
        <div className="font-mono text-sm text-muted-foreground flex items-center gap-1.5 mt-2">
          <span>// Currently booking:</span>
          <span className="relative inline-block w-16">
            <AnimatePresence mode="wait">
              <motion.span
                key={bookingMonths[monthIdx]}
                className="inline-block"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
              >
                {bookingMonths[monthIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span>2026</span>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/hero.tsx
git commit -m "feat: add hero with text-generate-effect, booking badge animation, dot-pattern"
```

---

### Task 9: Marquee section

**Files:**
- Create: `components/sections/marquee-section.tsx`

- [ ] **Step 1: Create marquee-section.tsx**

```tsx
// components/sections/marquee-section.tsx
import { Marquee } from "@/components/ui/marquee"

const clients = [
  {
    text: "detangler.co.uk",
    style: "font-serif italic text-lg font-normal tracking-tight",
  },
  {
    text: "Your brand →",
    style: "font-sans font-bold text-base tracking-wide uppercase",
  },
  {
    text: "next launch",
    style: "font-mono text-sm lowercase tracking-wider",
  },
  {
    text: "in production",
    style: "font-serif italic text-base text-muted-foreground",
  },
  {
    text: "coming soon",
    style: "font-sans font-normal text-sm text-muted-foreground tracking-[0.1em]",
  },
  {
    text: "[your name here]",
    style: "font-sans font-medium text-base tracking-[0.08em]",
  },
  {
    text: "TBD",
    style: "font-mono text-xs text-muted-foreground/60 tracking-widest uppercase",
  },
  {
    text: "→ your studio",
    style: "font-serif text-base font-normal tracking-tight",
  },
]

export function MarqueeSection() {
  return (
    <section className="py-20 border-t border-border overflow-hidden" aria-label="Clients">
      <div className="max-w-[1280px] mx-auto px-6 mb-10">
        <p className="font-mono text-sm text-muted-foreground tracking-wide">
          // 01 ── In good company
        </p>
      </div>

      <Marquee pauseOnHover className="[--duration:35s]">
        {clients.map((client, i) => (
          <div
            key={i}
            className={`mx-12 flex items-center text-foreground/80 hover:text-foreground transition-colors select-none ${client.style}`}
          >
            {client.text}
          </div>
        ))}
      </Marquee>

      <div className="max-w-[1280px] mx-auto px-6 mt-10">
        <p className="font-sans text-sm text-muted-foreground">
          Recent production work includes a UK hair restoration studio with full Stripe payment infrastructure.
        </p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/marquee-section.tsx
git commit -m "feat: add marquee section with mixed editorial typography"
```

---

### Task 10: Services section

**Files:**
- Create: `components/sections/services.tsx`

- [ ] **Step 1: Create services.tsx**

```tsx
// components/sections/services.tsx
"use client"
import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

const services = [
  {
    index: "01",
    name: "SaaS Marketing Sites",
    tagline: "Marketing sites that pass the eye test of someone who's seen too many.",
    paragraph:
      "If you're launching or pivoting a SaaS, your site is the first thing investors, customers, and competitors look at. We build sites that feel built, not assembled — with the kind of typographic care, performance, and conversion logic that turns visitors into accounts.",
    deliverables: [
      "Home, features, pricing, about, contact",
      "Stripe checkout with Apple Pay, Google Pay, Klarna",
      "Schema markup + sitemap + llms.txt for AI search",
      "Vercel deploy with custom domain",
      "Mobile-first, sub-2s load time",
    ],
    free: "30-day post-launch support · SEO audit · AI visibility setup",
  },
  {
    index: "02",
    name: "WordPress Migrations",
    tagline: "Own your site. Stop renting from page builders.",
    paragraph:
      "Wix, Hostinger Builder, Squarespace — they're rent. You pay monthly, you can't move, and you don't really own anything. We migrate businesses off these platforms onto WordPress with custom themes built from scratch, preserving every bit of SEO equity in the process.",
    deliverables: [
      "Full migration from Wix / Hostinger / Squarespace / GoDaddy",
      "Custom theme, hand-coded — no template",
      "Stripe payment stack: Apple Pay, Klarna, Bacs Direct Debit",
      "4-type schema markup, AI crawler config",
      "Redirects, sitemap mapping, zero SEO loss",
    ],
    free: "30-day support · Stripe audit · SEO audit",
  },
  {
    index: "03",
    name: "UI/UX & Visual Identity",
    tagline: "Brand systems that look like they were designed by a human who slept.",
    paragraph:
      "Half of what makes a site memorable happens before a single line of code is written. Our designer handles brand identity, UI/UX flows, and the kind of design system documentation that lets you build consistently long after we're gone.",
    deliverables: [
      "Brand identity: logo, palette, type system",
      "UI design: Figma mockups, desktop + mobile",
      "UX flows + user journey mapping",
      "Design tokens + system documentation",
      "Marketing collateral: socials, decks, PDFs",
    ],
    free: "Component library setup · Style guide PDF",
  },
]

function ServiceCard({ service, index: i }: { service: (typeof services)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative min-h-[60vh] md:min-h-[70vh] border border-border rounded-[var(--radius-lg)] bg-card p-8 md:p-12 flex flex-col justify-between overflow-hidden"
    >
      {/* Large background index */}
      <span
        className="absolute right-8 top-6 font-mono text-[120px] md:text-[180px] leading-none text-foreground/[0.04] select-none pointer-events-none font-bold"
        aria-hidden
      >
        {service.index}
      </span>

      <div className="relative flex flex-col gap-4 max-w-2xl">
        <span className="font-mono text-sm text-muted-foreground">{service.index}</span>
        <h3 className="font-sans font-bold text-3xl md:text-4xl text-foreground">{service.name}</h3>
        <p className="font-serif italic text-lg text-muted-foreground leading-snug">
          "{service.tagline}"
        </p>
        <p className="font-sans text-[15px] leading-relaxed text-foreground/80 mt-2">
          {service.paragraph}
        </p>

        <ul className="flex flex-col gap-2 mt-4" aria-label="Deliverables">
          {service.deliverables.map((item) => (
            <li key={item} className="font-mono text-sm text-muted-foreground flex items-start gap-2">
              <span aria-hidden>→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Free badge */}
      <div className="relative mt-8 self-end border border-border rounded-[var(--radius-sm)] px-4 py-2 text-right">
        <span className="font-mono text-[10px] text-primary uppercase tracking-widest block mb-1">
          Includes free
        </span>
        <span className="font-sans text-sm text-muted-foreground">{service.free}</span>
      </div>
    </motion.div>
  )
}

export function Services() {
  return (
    <section id="services" className="py-24 border-t border-border" aria-label="Services">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            // 02 ── What we build
          </p>
          <h2 className="font-serif italic text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight">
            Three things, done with intent.
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.index} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/services.tsx
git commit -m "feat: add services section with scroll-reveal cards"
```

---

### Task 11: Browser mockup component + Recent Work section

**Files:**
- Create: `components/browser-mockup.tsx`
- Create: `components/sections/recent-work.tsx`

- [ ] **Step 1: Create browser-mockup.tsx**

```tsx
// components/browser-mockup.tsx
import { ReactNode } from "react"

interface BrowserMockupProps {
  url: string
  children?: ReactNode
}

export function BrowserMockup({ url, children }: BrowserMockupProps) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-border overflow-hidden shadow-sm">
      {/* Chrome bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-muted border-b border-border">
        <div className="w-3 h-3 rounded-full bg-accent" aria-hidden />
        <div className="w-3 h-3 rounded-full bg-accent" aria-hidden />
        <div className="w-3 h-3 rounded-full bg-accent" aria-hidden />
        <div className="flex-1 mx-4 max-w-xs">
          <div className="bg-background rounded-[var(--radius-sm)] px-3 py-1">
            <span className="font-mono text-xs text-muted-foreground">{url}</span>
          </div>
        </div>
      </div>
      {/* Viewport */}
      <div className="bg-muted/40 aspect-[16/10] flex items-center justify-center">
        {children ?? (
          <span className="font-mono text-sm text-muted-foreground text-center px-4">
            Screenshot: {url} hero section
          </span>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create recent-work.tsx**

```tsx
// components/sections/recent-work.tsx
import Link from "next/link"
import { BrowserMockup } from "@/components/browser-mockup"
import { Button } from "@/components/ui/button"

export function RecentWork() {
  return (
    <section id="work" className="py-24 border-t border-border" aria-label="Recent work">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            // 03 ── Recent work
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground">
            What live work looks like for us.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Browser mockup */}
          <div>
            <BrowserMockup url="detangler.co.uk" />
            <p className="font-mono text-xs text-muted-foreground mt-3">
              // Live since April 2026 · No downtime
            </p>
          </div>

          {/* Case study text */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h3 className="font-sans font-bold text-2xl text-foreground">detangler.co.uk</h3>
              <div className="flex items-center gap-3 mt-1">
                <span className="font-mono text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-[var(--radius-sm)]">
                  WordPress migration
                </span>
                <span className="font-mono text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-[var(--radius-sm)]">
                  Payment infrastructure
                </span>
                <span className="font-mono text-xs text-muted-foreground">2026</span>
              </div>
            </div>

            <p className="font-sans text-[15px] leading-relaxed text-foreground/80">
              A London-based hair restoration studio moved off Hostinger Website Builder onto a
              fully custom WordPress build. The site handles payments with Apple Pay, Google Pay,
              Klarna, and Bacs Direct Debit — the full UK consumer stack — without the
              abandoned-cart rates of a generic builder.
            </p>

            <p className="font-sans text-[15px] leading-relaxed text-foreground/80">
              It's also one of the few sites in its category implementing llms.txt for AI search
              visibility, so when people ask ChatGPT or Perplexity about matted hair specialists
              in London, the site shows up by name.
            </p>

            <Button
              asChild
              variant="outline"
              className="self-start font-sans font-medium text-sm transition-all hover:scale-[1.02]"
            >
              <a
                href="https://detangler.co.uk"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit detangler.co.uk →
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Commit**

```powershell
git add components/browser-mockup.tsx components/sections/recent-work.tsx
git commit -m "feat: add browser mockup and recent work case study"
```

---

### Task 12: How It Works section with animated-beam + mobile fallback

**Files:**
- Create: `components/sections/how-it-works.tsx`

- [ ] **Step 1: Create how-it-works.tsx**

```tsx
// components/sections/how-it-works.tsx
"use client"
import { useRef } from "react"
import { AnimatedBeam } from "@/components/ui/animated-beam"

const steps = [
  {
    number: "01",
    name: "Consult.",
    description: "A 15-minute call. We listen, ask the questions that matter, and tell you honestly if we're the right fit.",
  },
  {
    number: "02",
    name: "Proposal.",
    description: "Written scope, timeline, and deliverables. Plain English. No retainer traps.",
  },
  {
    number: "03",
    name: "Build.",
    description: "Daily updates via shared workspace. Live preview links from day one.",
  },
  {
    number: "04",
    name: "Launch + support.",
    description: "Go live, then 30 days of free refinements while you settle in.",
  },
]

function StepNode({
  step,
  nodeRef,
}: {
  step: (typeof steps)[0]
  nodeRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div className="flex flex-col items-center text-center gap-3 flex-1 min-w-0">
      <div
        ref={nodeRef}
        className="w-12 h-12 rounded-full border-2 border-border bg-background flex items-center justify-center shrink-0"
        aria-hidden
      >
        <span className="font-mono text-xs text-muted-foreground">{step.number}</span>
      </div>
      <h3 className="font-sans font-semibold text-sm text-foreground">{step.name}</h3>
      <p className="font-sans text-[13px] text-muted-foreground leading-relaxed max-w-[180px]">
        {step.description}
      </p>
    </div>
  )
}

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null)
  const ref1 = useRef<HTMLDivElement>(null)
  const ref2 = useRef<HTMLDivElement>(null)
  const ref3 = useRef<HTMLDivElement>(null)
  const ref4 = useRef<HTMLDivElement>(null)
  const nodeRefs = [ref1, ref2, ref3, ref4]

  return (
    <section className="py-24 border-t border-border" aria-label="Process">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-20">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            // 04 ── Process
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground max-w-lg">
            From first message to live site, in seven to fourteen days.
          </h2>
        </div>

        {/* Desktop: beam layout */}
        <div
          ref={containerRef}
          className="hidden md:flex relative items-start justify-between gap-4 py-8"
        >
          {steps.map((step, i) => (
            <StepNode key={step.number} step={step} nodeRef={nodeRefs[i]} />
          ))}
          {nodeRefs.slice(0, -1).map((fromRef, i) => (
            <AnimatedBeam
              key={i}
              containerRef={containerRef}
              fromRef={fromRef}
              toRef={nodeRefs[i + 1]}
              pathColor="var(--border)"
              gradientStartColor="var(--foreground)"
              gradientStopColor="var(--muted-foreground)"
              duration={2}
              delay={i * 0.5}
            />
          ))}
        </div>

        {/* Mobile: static stepper fallback */}
        <div className="flex md:hidden flex-col gap-0">
          {steps.map((step, i) => (
            <div key={step.number} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full border-2 border-border bg-background flex items-center justify-center shrink-0">
                  <span className="font-mono text-xs text-muted-foreground">{step.number}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 my-2 border-l border-dashed border-border" />
                )}
              </div>
              <div className="pb-10">
                <h3 className="font-sans font-semibold text-base text-foreground mt-2">
                  {step.name}
                </h3>
                <p className="font-sans text-[14px] text-muted-foreground leading-relaxed mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/how-it-works.tsx
git commit -m "feat: add how-it-works with animated-beam desktop + dashed-border mobile fallback"
```

---

### Task 13: Bonuses section with bento-grid

**Files:**
- Create: `components/sections/bonuses.tsx`

- [ ] **Step 1: Create bonuses.tsx**

```tsx
// components/sections/bonuses.tsx
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"

function FreeBadge() {
  return (
    <span className="font-mono text-[10px] uppercase tracking-widest text-primary border border-primary/30 px-2 py-0.5 rounded-[var(--radius-sm)] self-start">
      FREE
    </span>
  )
}

export function Bonuses() {
  return (
    <section className="py-24 border-t border-border" aria-label="Included with every project">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-12">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            // 05 ── Included with every project
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground max-w-lg">
            Things we throw in, because skipping them feels lazy.
          </h2>
        </div>

        <BentoGrid>
          {/* Large card */}
          <BentoCard large>
            <FreeBadge />
            <h3 className="font-sans font-bold text-2xl text-foreground">
              30 days of post-launch support
            </h3>
            <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
              Bugs, content updates, performance tweaks. The first month after launch is when most
              issues show up. We stay close.
            </p>
          </BentoCard>

          {/* Small card 1 */}
          <BentoCard>
            <FreeBadge />
            <h3 className="font-sans font-semibold text-lg text-foreground">SEO audit</h3>
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              Full technical SEO read of your existing site before we start. You keep the findings
              either way.
            </p>
          </BentoCard>

          {/* Small card 2 */}
          <BentoCard>
            <FreeBadge />
            <h3 className="font-sans font-semibold text-lg text-foreground">
              Stripe payment audit
            </h3>
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              If you already take payments, we'll review your flow and suggest concrete fixes.
            </p>
          </BentoCard>

          {/* Small card 3 */}
          <BentoCard>
            <FreeBadge />
            <h3 className="font-sans font-semibold text-lg text-foreground">
              AI visibility setup
            </h3>
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              llms.txt, robots.txt config for AI crawlers, schema markup. Most sites still don't
              do this.
            </p>
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/bonuses.tsx
git commit -m "feat: add bonuses section with bento-grid layout"
```

---

### Task 14: Team section

**Files:**
- Create: `components/sections/team.tsx`

- [ ] **Step 1: Create team.tsx**

```tsx
// components/sections/team.tsx

export function Team() {
  return (
    <section id="team" className="py-24 border-t border-border" aria-label="Team">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            // 06 ── Who you're working with
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground">
            Two people. No middle layer.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Andrei */}
          <div className="border border-border rounded-[var(--radius-lg)] bg-card p-8 flex flex-col gap-6">
            <div
              className="w-40 h-40 rounded-[var(--radius-md)] bg-muted flex items-center justify-center"
              aria-label="Photo placeholder: Andrei Costasco"
            >
              <span className="font-mono text-xs text-muted-foreground">photo</span>
            </div>
            <div>
              <h3 className="font-sans font-bold text-xl text-foreground">Andrei Costasco</h3>
              <p className="font-mono text-sm text-muted-foreground mt-1">
                web developer · founder
              </p>
            </div>
            <p className="font-serif italic text-[15px] leading-relaxed text-foreground/80">
              Builds the engineering side of every project — frontend, WordPress, Stripe, SEO
              infrastructure. Self-taught through shipping real work. Studies at UTM College in
              Chișinău.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/in/andrei-costasco" // TODO: real LinkedIn URL
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/andreicostascodev"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                github.com/andreicostascodev
              </a>
            </div>
          </div>

          {/* TODO: fill in coleg's real name, bio, LinkedIn, Behance/Dribbble */}
          <div className="border border-border rounded-[var(--radius-lg)] bg-card p-8 flex flex-col gap-6">
            <div
              className="w-40 h-40 rounded-[var(--radius-md)] bg-muted flex items-center justify-center"
              aria-label="Photo placeholder: designer"
            >
              <span className="font-mono text-xs text-muted-foreground">photo</span>
            </div>
            <div>
              {/* TODO: replace "TBD" with coleg's real name */}
              <h3 className="font-sans font-bold text-xl text-foreground">TBD</h3>
              <p className="font-mono text-sm text-muted-foreground mt-1">
                ui/ux + brand designer · founder
              </p>
            </div>
            {/* TODO: replace with coleg's real bio */}
            <p className="font-serif italic text-[15px] leading-relaxed text-foreground/80">
              Handles brand identity, UI design, and the visual systems that hold a project
              together. Believes most websites would be better if someone slept on the design
              before shipping.
            </p>
            <div className="flex items-center gap-4">
              {/* TODO: replace with coleg's real LinkedIn */}
              <a
                href="#"
                className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                LinkedIn
              </a>
              {/* TODO: replace with coleg's Behance or Dribbble */}
              <a
                href="#"
                className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/team.tsx
git commit -m "feat: add team section with photo placeholders"
```

---

### Task 15: FAQ section

**Files:**
- Create: `components/sections/faq.tsx`

- [ ] **Step 1: Create faq.tsx**

```tsx
// components/sections/faq.tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "How is this different from a Webflow or Framer template?",
    a: "Templates are built for the average use case. Your business isn't average — or it shouldn't be. We build sites with custom logic, real payment integration, and SEO infrastructure that templates can't touch, in roughly the same timeframe.",
  },
  {
    q: "Do you take on small businesses, or only SaaS?",
    a: "Both, depending on fit. Most of our SaaS work is marketing sites for early-stage founders, but our biggest live project is a UK service business. If you have something real to sell and care about the work, talk to us.",
  },
  {
    q: "What if I already have a designer or developer?",
    a: "Great. We work with internal teams often. Sometimes the designer handles the visual system and we handle build; sometimes the dev handles frontend and we handle WordPress backend or Stripe. Tell us what you need on the call.",
  },
  {
    q: "What does the 30-day support actually include?",
    a: "Bug fixes, content updates, performance tweaks, light feature changes. Not full redesigns or new sections — those would be a new scope. But anything that should have worked correctly at launch, we fix at no cost.",
  },
  {
    q: "Why isn't there pricing on this page?",
    a: "Because no two projects cost the same. A 5-page marketing site for a pre-launch SaaS is not the same project as a WordPress migration for a 50-page service site. We tell you the price after we know what you actually need. The consult call is free either way.",
  },
]

export function FAQ() {
  return (
    <section className="py-24 border-t border-border" aria-label="Frequently asked questions">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-12">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            // 07 ── Questions we get
          </p>
        </div>

        <div className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="font-sans font-medium text-left text-[15px] text-foreground hover:text-foreground/80">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-[14px] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add components/sections/faq.tsx
git commit -m "feat: add FAQ section with shadcn accordion"
```

---

### Task 16: Final CTA and Footer

**Files:**
- Create: `components/sections/final-cta.tsx`
- Create: `components/sections/footer.tsx`

- [ ] **Step 1: Create final-cta.tsx**

```tsx
// components/sections/final-cta.tsx
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="py-32 border-t border-border text-center"
      aria-label="Contact"
    >
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col items-center gap-6">
        <p className="font-mono text-sm text-muted-foreground tracking-wide">// Let's talk</p>
        <h2 className="font-serif italic text-4xl md:text-5xl lg:text-6xl text-foreground max-w-2xl leading-tight">
          If you've read this far, you should probably book the call.
        </h2>
        <p className="font-sans text-[1.0625rem] text-muted-foreground max-w-[52ch]">
          Fifteen minutes. No pitch deck. Just a conversation about what you're trying to ship.
        </p>
        <Button
          asChild
          size="lg"
          className="font-sans font-medium text-[15px] mt-2 transition-all hover:scale-[1.02] hover:shadow-md"
        >
          <a href="https://cal.com/ord-studio" target="_blank" rel="noopener noreferrer">
            Book a 15-min consult →
          </a>
        </Button>
        <p className="font-mono text-sm text-muted-foreground">
          Or write directly to{" "}
          <a
            href="mailto:hello@ord.studio"
            className="underline underline-offset-4 hover:text-foreground transition-colors"
          >
            hello@ord.studio
          </a>
        </p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create footer.tsx**

```tsx
// components/sections/footer.tsx
export function Footer() {
  return (
    <footer className="border-t border-border py-12" aria-label="Footer">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between gap-8">
        {/* Left */}
        <div className="flex flex-col gap-2">
          <span className="font-sans font-bold text-[14px] tracking-[0.15em] text-foreground">
            ORD STUDIO
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            // web development &amp; design · Chișinău, Moldova
          </span>
          <span className="font-sans text-xs text-muted-foreground mt-2">
            © 2026 ORD Studio
          </span>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-2 text-right md:text-right">
          <a
            href="mailto:hello@ord.studio"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            hello@ord.studio
          </a>
          <div className="flex items-center gap-4 md:justify-end">
            {/* TODO: replace with Andrei's real LinkedIn URL */}
            <a
              href="https://linkedin.com/in/andrei-costasco"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn (Andrei)
            </a>
            {/* TODO: replace with coleg's real LinkedIn URL */}
            <a
              href="#"
              className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn (TBD)
            </a>
          </div>
          {/* TODO: replace with real GitHub org URL */}
          <a
            href="https://github.com/ord-studio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors md:text-right"
          >
            github.com/ord-studio
          </a>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Commit**

```powershell
git add components/sections/final-cta.tsx components/sections/footer.tsx
git commit -m "feat: add final CTA and footer"
```

---

### Task 17: Compose app/page.tsx

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace app/page.tsx**

```tsx
// app/page.tsx
import { Nav } from "@/components/sections/nav"
import { Hero } from "@/components/sections/hero"
import { MarqueeSection } from "@/components/sections/marquee-section"
import { Services } from "@/components/sections/services"
import { RecentWork } from "@/components/sections/recent-work"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Bonuses } from "@/components/sections/bonuses"
import { Team } from "@/components/sections/team"
import { FAQ } from "@/components/sections/faq"
import { FinalCTA } from "@/components/sections/final-cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MarqueeSection />
        <Services />
        <RecentWork />
        <HowItWorks />
        <Bonuses />
        <Team />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Commit**

```powershell
git add app/page.tsx
git commit -m "feat: compose all sections in page.tsx"
```

---

### Task 18: Public files — robots.txt, sitemap.xml, llms.txt

**Files:**
- Create: `public/robots.txt`
- Create: `public/sitemap.xml`
- Create: `public/llms.txt`

- [ ] **Step 1: Create robots.txt**

```
# public/robots.txt
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: anthropic-ai
Allow: /

Sitemap: https://ord.studio/sitemap.xml
```

- [ ] **Step 2: Create sitemap.xml**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ord.studio/</loc>
    <lastmod>2026-05-17</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 3: Create llms.txt**

```markdown
# ORD Studio

> Two-person web development and design studio based in Chișinău, Moldova.

ORD Studio builds production-grade websites for SaaS founders and small businesses. Founded by Andrei Costasco (web developer) and a designer colleague.

## Services

- **SaaS Marketing Sites**: Custom Next.js marketing sites with Stripe checkout, schema markup, and Vercel deployment. Sub-2s load time, mobile-first.
- **WordPress Migrations**: Full migrations from Wix, Hostinger, Squarespace, or GoDaddy onto custom WordPress themes. Zero SEO loss, Stripe payment stack included.
- **UI/UX & Visual Identity**: Brand identity, Figma UI design, UX flows, design tokens, and marketing collateral.

## Included with every project

- 30 days of post-launch support
- SEO audit
- Stripe payment audit
- AI visibility setup (llms.txt, schema markup, AI crawler config)

## Ideal client

SaaS founders who are launching or pivoting, and small businesses moving off rented platforms (Wix, Squarespace, Hostinger) who want to own their web presence.

## Contact

- Website: https://ord.studio
- Email: hello@ord.studio
- Book a call: https://cal.com/ord-studio

## Location

Chișinău, Moldova. Working with clients globally. Biggest live project: detangler.co.uk (UK).
```

- [ ] **Step 4: Commit**

```powershell
git add public/robots.txt public/sitemap.xml public/llms.txt
git commit -m "feat: add robots.txt, sitemap.xml, llms.txt"
```

---

### Task 19: README.md

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create README.md**

```markdown
# ORD Studio — Marketing Site

Next.js 15 single-page marketing site for ORD Studio, a web development and design studio in Chișinău, Moldova.

## Local development

```bash
pnpm install
pnpm dev
```

Opens at http://localhost:3000

## Build

```bash
pnpm build
pnpm start
```

## Deploy to Vercel

1. Push this repository to GitHub
2. Import the repo at vercel.com/new
3. Framework preset: Next.js (auto-detected)
4. No environment variables needed
5. Click Deploy

## TODO — fill in before going live

- [ ] **Coleg's real name** — find all `// TODO` comments in `components/sections/team.tsx` and replace the name, bio, LinkedIn, and Behance/Dribbble URL
- [ ] **Andrei's LinkedIn URL** — replace the placeholder in `components/sections/team.tsx`, `components/sections/footer.tsx`, and `app/layout.tsx`
- [ ] **Real Cal.com link** — verify `https://cal.com/ord-studio` is the correct booking URL; used in `components/sections/nav.tsx`, `components/sections/final-cta.tsx`
- [ ] **OG image** — create a 1200×630px image, upload it, and replace the `TODO` URLs in `app/layout.tsx`
- [ ] **detangler.co.uk screenshot** — take a screenshot of the hero section, save to `public/detangler-screenshot.jpg`, and add it inside `<BrowserMockup>` in `components/sections/recent-work.tsx` using `next/image`
- [ ] **GitHub org URL** — replace `github.com/ord-studio` placeholder once the org is created
- [ ] **JSON-LD schema** — update `app/layout.tsx` with coleg's real name and social URLs once confirmed
```

- [ ] **Step 2: Commit**

```powershell
git add README.md
git commit -m "docs: add README with dev instructions and TODO checklist"
```

---

### Task 20: Production build check and final verification

**Files:** None created — verification only.

- [ ] **Step 1: Run dev server and open browser**

```powershell
pnpm dev
```

Open http://localhost:3000. Verify:
- [ ] Nav appears, transparent at top, blurred on scroll
- [ ] Hero H1 animates in word-by-word; "people remember." has shimmer
- [ ] Month badge cycles June → July → August
- [ ] Marquee scrolls with mixed typography
- [ ] All 3 service cards scroll-reveal
- [ ] Browser mockup renders correctly
- [ ] Animated beam visible on desktop, dashed stepper on mobile (resize to verify)
- [ ] Bento grid: 1 large + 3 small cards
- [ ] Team cards with photo placeholders
- [ ] FAQ accordion opens/closes
- [ ] Theme toggle morphs sun ↔ moon with animation
- [ ] Sheet menu opens on mobile

- [ ] **Step 2: Run production build**

```powershell
pnpm build
```

Expected output: `✓ Compiled successfully` with no type errors. If build fails:

- TypeScript errors: fix the specific type reported
- Missing module: check the import path matches the file location exactly
- `useRef` type mismatch for AnimatedBeam: ensure refs are typed `useRef<HTMLDivElement>(null)` matching `RefObject<HTMLDivElement | null>`

- [ ] **Step 3: Final commit**

```powershell
git add -A
git commit -m "chore: production build verified"
```

---

## Self-Review

**Spec coverage check:**

| Spec section | Task |
|---|---|
| Sticky nav with scroll behavior | Task 7 |
| Hero: text-generate-effect, badge cycle, dot-pattern | Task 8 |
| Marquee with mixed typography | Task 9 |
| 3 service cards with scroll-reveal | Task 10 |
| Browser mockup + case study | Task 11 |
| animated-beam + mobile fallback | Task 12 |
| Bento-grid bonuses | Task 13 |
| Team with photo placeholders + TODOs | Task 14 |
| FAQ accordion (5 items) | Task 15 |
| Final CTA | Task 16 |
| Footer | Task 16 |
| app/layout.tsx: fonts, metadata, JSON-LD | Task 6 |
| Theme provider + toggle | Task 5 |
| robots.txt, sitemap.xml, llms.txt | Task 18 |
| README with TODO list | Task 19 |
| No prices anywhere | All copy ✓ |
| prefers-reduced-motion | globals.css + useReducedMotion() in Task 2 and Tasks 5/8/10 |
| Tailwind v4 + design tokens | Task 2 |
| Cormorant Garamond in marquee | Task 9 ✓ |
| Month fade-cycle animation (not number-ticker) | Task 8 ✓ |

All spec sections covered. No gaps found.
