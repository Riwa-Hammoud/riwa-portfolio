<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Site-wide spacing rule

Keep these values when adding or changing sections (desktop at 1440 / mobile at 390):

| Where | Desktop | Mobile |
| --- | --- | --- |
| Section to section (`--spacing-section`, fluid) | 112px | 64px |
| Section header block to content (`SectionHeading` bottom padding) | 48px | 32px |
| Section title to subtitle | 8px | 8px |
| Between stacked major groups (Experience companies, roles) | 48px to 64px | 32px to 40px |
| Inside a card or role block (heading, text, tags) | 12px to 16px | 12px |

Grids of sibling cards (Projects, Notes) stay at 24px so the cards read as one group.
