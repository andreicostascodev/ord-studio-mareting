# ORD Studio — Marketing Site

Next.js 16 single-page marketing site for ORD Studio, a web development and design studio in Chișinău, Moldova.

## Local development

```bash
npm install
npm run dev
```

Opens at http://localhost:3000

## Build

```bash
npm run build
npm start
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
- [ ] **OG image** — create a 1200×630px image, upload it, and replace the TODO URLs in `app/layout.tsx`
- [ ] **detangler.co.uk screenshot** — take a screenshot of the hero section, save to `public/detangler-screenshot.jpg`, and add it inside `<BrowserMockup>` in `components/sections/recent-work.tsx` using `next/image`
- [ ] **GitHub org URL** — replace `github.com/ord-studio` placeholder once the org is created
- [ ] **JSON-LD schema** — update `app/layout.tsx` with coleg's real name and social URLs once confirmed
