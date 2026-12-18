import type { CaseStudy } from "@/types";

export const linfolioStudy: CaseStudy = {
  summary:
    "A digital profile and mini-website builder that gives professionals and small businesses one customizable, shareable link to show their services, products, portfolio and contact details. Our team started it at Codendot, and I worked on its backend, owning authentication and the production data migration.",
  role: "Backend engineer",
  period: "Aug 2025 - Sep 2026",
  status: "Live product, nearly 500 customers",
  facts: [{ label: "Team", value: "Five: two frontend, two backend, one lead" }],
  highlights: [
    "Owned authentication: backend-enforced access control, email OTP sign-up, and Google and Apple sign-in checked by one server-side token verifier.",
    "Owned the production data migration: users, licenses, subscriptions, profiles, visitors and every profile block, moved in three re-runnable phases while the old database was only read from.",
    "Worked on custom domains, queue-based email and server-side media handling, and fixed many production bugs.",
  ],
  links: [{ label: "Visit linfolio.com", href: "https://linfolio.com" }],
  sections: [
    {
      id: "overview",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "Professionals and small business owners need an affordable, simple online presence that builds credibility and turns visitors into customers. A full website is too much for many of them. Linfolio gives them one simple page and one shareable link.",
        },
        {
          type: "paragraph",
          text: "It is a multi-tenant platform serving nearly 500 customers, built with PHP (Yii2), Vue 3 and MySQL. Linfolio is a Codendot product, and our team started it. It was not an older product that I joined.",
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          type: "list",
          items: [
            "One of two backend engineers in a team of five: two frontend engineers, two backend engineers and a team lead.",
            "Owned authentication and the production data migration.",
            "Built some of the onboarding APIs.",
            "Contributed to billing, which I did not own.",
            "Fixed many production bugs along the way.",
          ],
        },
      ],
    },
    {
      id: "built",
      title: "What I built",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Authentication and access control",
              text: "Backend-enforced role-based access (bitwise user flags and per-tier API rules), JWT sessions, password hashing, email OTP verification and a reCAPTCHA check on sign-up. Google and Apple sign-in go through one token verifier.",
            },
            {
              title: "Custom domains and SEO",
              text: "Custom domain linking and backend-driven SEO that turn user profiles into business-ready landing pages.",
            },
            {
              title: "Admin API",
              text: "An admin API layer with advanced filtering, pagination, CRUD and alerting, built on a layered architecture.",
            },
            {
              title: "Email and media",
              text: "Queue-based email processing that keeps mail delivery out of API requests, and chunked media uploads, where the browser resizes each image to the sizes a page needs and the server stitches the chunks into a file and records it, with image optimization and storage measured per subscription.",
            },
          ],
        },
      ],
    },
    {
      id: "how",
      title: "How it works",
      blocks: [
        {
          type: "paragraph",
          text: "Google and Apple sign-in happen on the client through Firebase. The backend receives one ID token, verifies it once, and from there every provider follows the same path.",
        },
        {
          type: "flow",
          label: "Provider-agnostic sign-in",
          caption:
            "The token check covers the signature, expiry, audience and issuer. Adding Apple took about half an hour, and other providers would take as little.",
          stages: [
            [
              { label: "Google" },
              { label: "Apple" },
              { label: "Other providers", detail: "same pattern" },
            ],
            [{ label: "Firebase ID token", detail: "checked by one server-side verifier", highlight: true }],
            [{ label: "Account", detail: "existing email logs in, a new one needs an invitation" }],
            [{ label: "Session", detail: "JWT" }],
          ],
        },
        {
          type: "figure",
          src: "/images/projects/linfolio/login.webp",
          alt: "The Linfolio sign-in screen on a phone and on desktop, with email and password fields and Continue with Google and Continue with Apple buttons.",
          caption: "The sign-in screen on a phone and on desktop. Email, Google and Apple all go through the same backend.",
          width: 1800,
          height: 675,
        },
        {
          type: "paragraph",
          text: "Custom domains work the same way for visitors. A request that arrives on a customer's own domain is matched to that customer's profile, and the page it returns uses that domain for its canonical link, its link previews and its structured data.",
        },
        {
          type: "flow",
          label: "Email queue",
          caption: "Mail delivery runs in the background, so an API request never waits on an email.",
          stages: [
            [{ label: "API request", detail: "returns right away" }],
            [{ label: "Email queue", highlight: true }],
            [{ label: "Worker", detail: "sends the email" }],
          ],
        },
        {
          type: "figure",
          src: "/images/projects/linfolio/domain-previews.webp",
          alt: "Two link previews of the same demo profile, one on its Linfolio link and one on a custom domain, both showing the same title, description and image.",
          caption: "The same demo profile on its Linfolio link and on a custom domain, with the same title, description and image in the link preview.",
          width: 1305,
          height: 966,
        },
        {
          type: "paragraph",
          text: "Resellers and custom domains were the trickiest business rules. I also suggested a stronger ownership check, where the user adds a specific TXT record to the domain to prove they control it, but the shipped version took a different approach.",
        },
      ],
    },
    {
      id: "migration",
      title: "The migration",
      blocks: [
        {
          type: "paragraph",
          text: "The platform went through a full re-architecture with a redesigned schema, and I moved all production data to it. It was hard for two reasons: the old project had corrupted data, and the schema had changed enormously, because the refactor was meant to improve both the schema and the code.",
        },
        {
          type: "stats",
          items: [
            { value: "34", label: "Tables" },
            { value: "47", label: "Foreign keys" },
            { value: "80K", label: "Rows, approximately" },
          ],
        },
        {
          type: "flow",
          label: "The migration",
          caption: "The old database was backed up and kept, so we could roll back safely if anything went wrong.",
          stages: [
            [{ label: "Old database", detail: "corrupted data, old schema" }],
            [
              { label: "Backup", detail: "kept for rollback" },
              { label: "Migration", detail: "to the redesigned schema", highlight: true },
            ],
            [{ label: "New database", detail: "34 tables, 47 foreign keys" }],
            [{ label: "Profile check", detail: "manual" }],
          ],
        },
        {
          type: "paragraph",
          text: "I verified the result by checking that profiles came across unchanged, with zero discrepancy in the profiles I checked. That check was manual, not automated, and the kept backup was the safety net. I would automate it next time.",
        },
        {
          type: "paragraph",
          text: "The migration is three console commands that run one after another. Each one saves the old-to-new ID maps to disk, so a phase can be fixed and re-run without repeating the earlier ones. The old database was only read from, never written to, and the profile, license, subscription and block steps each ran in a single transaction, so a failure rolled that step back.",
        },
        {
          type: "flow",
          label: "Three phases",
          caption: "Each phase reads the ID maps the previous one saved.",
          stages: [
            [{ label: "Core data", detail: "users, licenses, subscriptions" }],
            [{ label: "Profiles", detail: "profiles, paths, visitors" }],
            [{ label: "Blocks", detail: "every profile block and its media", highlight: true }],
          ],
        },
        {
          type: "table",
          caption: "The parts of the old data that needed real work.",
          columns: ["Problem", "What the migration did"],
          rows: [
            [
              "Duplicate accounts",
              "Users with the same email were merged into one, and their roles were combined so nobody lost access.",
            ],
            [
              "Passwords",
              "Password hashes were carried over unchanged, so nobody had to reset a password.",
            ],
            [
              "Profiles in one blob",
              "In the old system a whole profile, its theme, contacts and blocks, lived in one JSON column, often encoded twice. I decoded it and split it into profiles, blocks and media records.",
            ],
            [
              "Images",
              "Every image was downloaded again and converted to WebP, so migrated profiles use less storage than before.",
            ],
            [
              "Expired subscriptions",
              "A subscription marked active whose end date had passed was flagged as expired.",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Some old data did not come across, and I documented it. Profiles that had several content rows, a leftover from very old versions, were treated as corrupted and left out. A few fields the old schema never stored, such as visitor referrer and operating system, stay empty.",
        },
      ],
    },
    {
      id: "decisions",
      title: "Key decisions",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "A provider-agnostic auth system",
              decision: "Put every sign-in provider behind one interface.",
              why: "Firebase handles the provider on the client, and the backend verifies one kind of token. Adding a provider should not need a long configuration or a change in logic. Google, the first provider, took some time. Apple took barely half an hour, and others such as Facebook would take just as little.",
            },
            {
              title: "Never trust the client",
              decision:
                "Validate every flow on the server, including login, signup, guest-to-user migration and payment.",
              why: "It follows OWASP authentication principles, so a modified client cannot skip a rule.",
            },
            {
              title: "A migration with a way back",
              decision: "Back up the old database and keep it until the new one was verified.",
              why: "The migration touched every table, because users, licenses, subscriptions, profiles, visitors and blocks together cover the whole database, so a safe rollback mattered more than speed. Reading from the old database and writing to the new one meant a failed run could simply be fixed and repeated.",
              tradeoff: "The verification was manual, not automated.",
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Outcome",
      blocks: [
        {
          type: "list",
          items: [
            "A production data migration with zero data discrepancy in the profiles I checked.",
            "A sign-in system where a new provider takes about half an hour to add.",
            "A live product for nearly 500 customers, with backend-driven landing pages, custom domains and admin tooling.",
          ],
        },
      ],
    },
    {
      id: "learned",
      title: "What I learned",
      collapsed: true,
      blocks: [
        {
          type: "list",
          items: [
            "Investigating production bugs safely, and how much tests matter. Tests would have saved a lot of time on problems that reached production, which is why Nemouw has them from the start.",
            "Some bugs come from updating versions in production, so I chose Docker on Nemouw to keep environments identical.",
            "Clean code in a package-by-layer structure and how the separation works. On Nemouw I chose to go further with package by feature.",
            "Agree on business decisions before implementing, to avoid rework and spaghetti code from changing a feature again and again.",
            "Job queues fit marketing and transactional emails. Password reset and invitation emails are instant, so Nemouw does not need a queue for them.",
          ],
        },
      ],
    },
  ],
};
