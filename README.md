# Riwa Hammoud portfolio

Next.js 16 (App Router), TypeScript, Tailwind CSS v4. Package manager: **pnpm**.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm typecheck && pnpm lint && pnpm build
```

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) in production. It feeds canonical URLs, the sitemap, social cards and structured data.

## Content

All text lives in `src/data`:

- `projects.ts` and `case-studies/*.ts`: project cards and full case-study pages. A project without a `study` stays a card with no page.
- `blogs.ts`: blog posts shown on `/blog` and `/blog/<id>`.
- `career.ts`, `credentials.ts`, `site.ts`: experience, education and links.

### Draft case studies

A case study with `draft: true` shows a visible "Draft" notice, is set to `noindex`, and is left out of the sitemap, `llms.txt` and structured data. Replace the mock text, delete `draft: true`, and the page is published.

### Adding links later

Each case study has a `links` array. Add `{ label: "View live project", href: "https://..." }` to it when the project is live.

### Images

Cover images are listed in the data files and live in `public/images`. See `public/images/README.md` to swap them. Each cover accepts an optional `position` (CSS object-position) to control cropping.
