import type { CaseStudy } from "@/types";

export const linfolioStudy: CaseStudy = {
  summary:
    "A digital profile and mini-website builder that gives professionals and small businesses one customizable, shareable link to show their services, products, portfolio and contact details. I worked on its backend.",
  role: "Backend engineer",
  period: "Aug 2025 - Sep 2026",
  status: "Live product, nearly 500 customers",
  links: [{ label: "Visit linfolio.com", href: "https://linfolio.com" }],
  sections: [
    {
      id: "overview",
      title: "The product",
      blocks: [
        {
          type: "paragraph",
          text: "Linfolio helps professionals and small businesses build credibility and turn visitors into customers through one simple page. The paying customers are professionals and business owners who need an affordable, simple online presence.",
        },
        {
          type: "paragraph",
          text: "It is a multi-tenant platform serving nearly 500 customers, built with PHP (Yii2), Vue 3 and MySQL. Linfolio is a product of Codendot.",
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          type: "paragraph",
          text: "I was one of two backend engineers in a team of five: two frontend engineers, two backend engineers and a team lead.",
        },
        {
          type: "list",
          items: [
            "I owned authentication and the production data migration.",
            "I built some of the onboarding APIs.",
            "I worked on billing, without owning it fully.",
            "I fixed many production bugs along the way.",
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
              text: "Backend-enforced RBAC, JWT sessions, password hashing, email verification and rate limiting. Google and Apple sign-in sit behind a Firebase abstraction layer.",
            },
            {
              title: "Subscription billing",
              text: "PayPal subscription billing with webhook-based payment-state reconciliation, so subscription status matches payment events. Tier features are validated at the API level.",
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
              text: "Queue-based email processing that keeps mail delivery out of API requests, and server-side media uploads with image optimization, validation and per-tier storage controls.",
            },
          ],
        },
      ],
    },
    {
      id: "decisions",
      title: "Key decisions",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "A provider-agnostic auth system",
              text: "Adding a login provider should not need a long configuration or a change in logic. The first provider, Google, took some time. Adding Apple login took barely half an hour, and others such as Facebook would take just as little.",
            },
            {
              title: "Never trust the client",
              text: "Every flow is validated on the server, including login, signup, guest-to-user migration and payment, following OWASP authentication principles.",
            },
            {
              title: "A migration with a way back",
              text: "The platform went through a full re-architecture with a redesigned schema, and I moved all production data to it: 34 tables, 47 foreign keys and about 80,000 rows. The old database was backed up and kept so we could roll back safely.",
            },
          ],
        },
      ],
    },
    {
      id: "migration",
      title: "The hardest problem: the migration",
      blocks: [
        {
          type: "paragraph",
          text: "The migration was hard for two reasons. The old project had corrupted data, and the schema had changed enormously because the refactor was meant to improve both the schema and the code.",
        },
        {
          type: "paragraph",
          text: "I verified the result by checking that profiles came across unchanged. That check was manual, not automated, and the kept backup was the safety net. I would automate it next time.",
        },
      ],
    },
    {
      id: "business-logic",
      title: "Business logic that was tricky",
      blocks: [
        {
          type: "paragraph",
          text: "Resellers and custom domains were the trickiest rules. Custom domains were implemented. I also suggested a stronger ownership check, where the user adds a specific TXT record to the domain to prove they control it, but the shipped version took a different approach.",
        },
      ],
    },
    {
      id: "learned",
      title: "What I learned and carry into Nemouw",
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
    {
      id: "outcomes",
      title: "Outcomes",
      blocks: [
        {
          type: "list",
          items: [
            "Lower integration costs, because new providers plug into the existing auth system.",
            "A stronger security posture aligned with OWASP standards.",
            "Better SEO visibility and customer acquisition from backend-driven landing pages.",
            "Real-time, backend-driven control for admins, which cut manual work.",
            "A production data migration with zero data discrepancy in the profiles I checked.",
          ],
        },
      ],
    },
  ],
};
