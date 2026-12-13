
# My Portfolio

My personal portfolio showcasing my experience, projects, and journey as a software engineer.

Built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## What's Inside

- **Career:** My professional experience and education.
- **Projects:** Selected projects and case studies.
- **Field Notes:** A deployment teaching session and a production debugging story.

## Updating Content

Portfolio content is managed in `src/data`.

- `career.ts` for experience and education.
- `projects.ts` and `case-studies/` for projects.
- `blogs.ts` for blog posts.
- `credentials.ts` and `site.ts` for credentials and site information.

Project images are stored in `public/images`. See its README for instructions on replacing them.

## Deployment

The portfolio is deployed on [Vercel](https://vercel.com/).

To deploy your own version, connect the repository to Vercel and set `NEXT_PUBLIC_SITE_URL` to your website URL.

## Tech Stack

Next.js · TypeScript · Tailwind CSS · pnpm
