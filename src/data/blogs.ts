import { LINKEDIN_URL } from "@/data/site";
import type { BlogsContent } from "@/types";

const POSTS_BASE = "https://www.linkedin.com/posts/riwa-hammoud_";

/** Posts are the author's own LinkedIn writing, republished in full. Newest first. */
export const blogsContent: BlogsContent = {
  title: "Blogs",
  subtitle: "Notes on backend engineering and system design",
  actionLabel: "Read post",
  viewAll: { label: "View all posts", href: "/blog" },
  items: [
    {
      id: "mvp-schema-lesson",
      title: "I had a database schema that could handle features my app didn't even have yet",
      description:
        "Why I stripped a project down to the one problem it solved, and what cutting scope taught me about MVPs.",
      image: {
        src: "/images/blog/mvp.svg",
        alt: "Cover illustration with a single block standing out from faded outlines",
      },
      publishedAt: "2026-09-07",
      tags: ["MVP", "Database design", "Product thinking"],
      sourceUrl: `${POSTS_BASE}softwaredevelopment-mvp-buildinpublic-startuplessons-activity-7502677697622622208-WgSx`,
      body: [
        { type: "paragraph", text: "I had a database schema that could handle features my app didn't even have yet." },
        {
          type: "paragraph",
          text: "When I started a project recently, I had a bunch of ideas, and I turned each one into a schema design before writing a single line of real functionality. Tables for things I might need. Relationships for edge cases I hadn't even validated. It looked thorough. It felt productive. It wasn't.",
        },
        { type: "paragraph", text: "I was designing for a product that didn't exist yet." },
        {
          type: "paragraph",
          text: "At some point I stopped and asked myself a simpler question: what can I actually give up in the first version? Not what's nice to have, but what can I cut without losing the core idea.",
        },
        {
          type: "paragraph",
          text: "That's the part that's harder than it sounds, because the urge to build everything at once is real. Every idea feels essential when it's still just an idea.",
        },
        {
          type: "paragraph",
          text: "So I went the other way. I stripped it down to the one problem the app was actually solving, nothing more, and decided to launch a working v1 around that.",
        },
        { type: "paragraph", text: "No extra schemas, no supporting features \"for later\", no polish that wasn't earned yet." },
        {
          type: "paragraph",
          text: "What surprised me wasn't how much I cut, it was how fast I moved once I did. No excuses to delay, no engineering for hypothetical scale, no second-guessing scope.",
        },
        {
          type: "paragraph",
          text: "Just a functioning product I could actually test, show people, and get real signal on, instead of a perfect plan sitting untouched on my laptop.",
        },
        {
          type: "paragraph",
          text: "An MVP isn't the lazy version of an idea. It's the version that forces you to find out if the idea was even right in the first place, before you spend weeks building around it.",
        },
        {
          type: "paragraph",
          text: "The best time I ever saved on a project wasn't from writing faster code. It was from writing less of it, on purpose.",
        },
      ],
    },
    {
      id: "price-vs-time",
      title: "The real cost of a decision isn't what you pay upfront, it's what you lose waiting",
      description:
        "Choosing between a paid API that works today and a free one with an approval queue, and what waiting really cost.",
      image: {
        src: "/images/blog/tradeoffs.svg",
        alt: "Cover illustration with a balance between a coin and a clock",
      },
      publishedAt: "2026-08-14",
      tags: ["Engineering decisions", "Backend development", "Dependencies"],
      sourceUrl: `${POSTS_BASE}softwareengineering-backenddevelopment-engineeringdecisions-activity-7493943598271438848-tEcw`,
      body: [
        { type: "paragraph", text: "The real cost of a decision isn't what you pay upfront, it's what you lose waiting." },
        { type: "paragraph", text: "We needed to integrate a business API. Two paths were on the table:" },
        {
          type: "list",
          items: [
            "Google Places API: costs money, but it's ready to go. Clean docs, predictable pricing, integrate today.",
            "Google My Business API: free, but access isn't instant. You apply, you wait, and you don't control that clock, Google does.",
          ],
        },
        {
          type: "paragraph",
          text: "I flagged early on that the approval queue was the real risk here, it's a dependency outside our control, and we had no way to predict how long it would take.",
        },
        {
          type: "paragraph",
          text: "Still, the free option was the safer call on paper. No subscription cost is an easy number to defend.",
        },
        {
          type: "paragraph",
          text: "So we waited. Weeks passed with no real progress, because the bottleneck wasn't our code, it was someone else's timeline.",
        },
        {
          type: "paragraph",
          text: "Now we're circling back to Places API anyway, except this time we're paying the dollar cost and the time we already lost.",
        },
        {
          type: "paragraph",
          text: "That's the part that doesn't show up on a pricing page: money is a cost you can measure before you commit. Time is a cost you only see after it's gone, and by then you can't get it back.",
        },
        {
          type: "paragraph",
          text: "How do you weigh price against time when a dependency is outside your control? Curious how other teams handle this tradeoff.",
        },
      ],
    },
    {
      id: "code-architecture-mentorship",
      title: "Writing features is one part of the job. Writing code others can maintain is the other",
      description:
        "What my backend mentorship taught me about reading a codebase and asking whether each layer does its own job.",
      image: {
        src: "/images/blog/separation-of-concerns.svg",
        alt: "Cover illustration with three stacked layers",
      },
      publishedAt: "2026-05-18",
      tags: ["Clean code", "Code architecture", "Mentorship"],
      sourceUrl: `${POSTS_BASE}backenddevelopment-softwareengineering-activity-7462038770092101633-XYVL`,
      body: [
        { type: "paragraph", text: "Writing features is one part of the job. Writing code others can maintain is the other." },
        {
          type: "paragraph",
          text: "Deployment was Part 1 of my mentorship with Vreij Lal. Now I'm into Part 2: code architecture. And honestly, it's humbling.",
        },
        { type: "paragraph", text: "He's taught me how to look at a codebase and ask the right questions:" },
        {
          type: "list",
          items: [
            "Are routes doing business logic they shouldn't?",
            "Is the data layer handling things the service layer should own?",
            "Is this class doing two jobs when it should be one?",
          ],
        },
        {
          type: "paragraph",
          text: "The principles behind this: SOLID, DRY, separation of concerns, loose coupling aren't new. But seeing them applied to real legacy code makes them land differently.",
        },
        {
          type: "paragraph",
          text: "The goal isn't clean code for its own sake. It's code that's easy to change, easy to debug, and easy for another developer to understand at 3am when something breaks.",
        },
        {
          type: "paragraph",
          text: "I'm still learning. But I now have a framework for how to think about code quality, not just how to write features.",
        },
        { type: "paragraph", text: "Grateful to have a mentor who pushes that distinction." },
      ],
    },
    {
      id: "docker-build-droplet",
      title: "A tutorial won't prepare you for a live server dying",
      description:
        "Debugging a Docker build that overloaded a droplet, then moving the build to GitHub Actions and GHCR.",
      image: {
        src: "/images/blog/deployment.svg",
        alt: "Cover illustration with stacked container boxes",
      },
      publishedAt: "2026-05-13",
      tags: ["Docker", "DevOps", "Debugging"],
      sourceUrl: `${POSTS_BASE}backenddevelopment-devops-docker-activity-7460256593226395648-NbRK`,
      body: [
        { type: "paragraph", text: "A tutorial won't prepare you for a live server dying." },
        {
          type: "paragraph",
          text: "A friend asked me to help deploy his brother's website. I applied everything I'd learned. But when Docker tried to build the image directly on the server, bun build consumed so much RAM it overloaded the droplet. The site went down.",
        },
        { type: "paragraph", text: "Here's how I debugged it:" },
        {
          type: "list",
          items: [
            "SSH'd into the server",
            "Opened htop and watched RAM spike to 100%",
            "Identified bun build as the culprit",
            "Tried memory swap, it helped, but was not enough",
            "Final fix: moved the Docker build to GitHub Actions, pushed the image to GHCR, pulled the ready-made image on the server",
          ],
        },
        { type: "paragraph", text: "No heavy build on the server. Downtime cut to a minimum." },
        { type: "paragraph", text: "Real debugging is calm, methodical, and tool-driven. Not guesswork." },
      ],
    },
  ],
};

/** Where the full archive of posts lives. */
export const BLOG_ARCHIVE_URL = LINKEDIN_URL;
