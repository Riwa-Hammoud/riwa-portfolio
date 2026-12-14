import type { CareerContent } from "@/types";

export const careerContent: CareerContent = {
  title: "Experience",
  showLabel: "Show details",
  hideLabel: "Hide details",
  showAllLabel: "Show all highlights",
  hideAllLabel: "Show fewer highlights",
  organizations: {
    Nemouw: { location: "Lebanon" },
    Codendot: { location: "Tripoli, Lebanon", period: "Dec 2024 - Sep 2026" },
  },
  experiences: [
    {
      id: "nemouw-cofounder",
      organization: "Nemouw",
      role: "Co-Founder & Backend Engineer",
      company: "Nemouw (Early-Stage, Pre-Launch)",
      location: "Lebanon",
      period: "Sep 2026 - Present",
      employmentType: "Co-founder",
      context: "Pre-launch",
      summary:
        "Specialist-discovery platform for child development and therapy. I own the backend, database and DevOps.",
      highlights: [],
      areas: [
        {
          title: "Architecture",
          text: "Migrated from Spark Java to Spring Boot (Java 25) and Spring Security, packaged by feature, with Spring Modulith tests that fail the build when one module reaches into another.",
        },
        {
          title: "Security",
          text: "OTP-verified signup, rate-limited attempts, HttpOnly-cookie JWT sessions, rotating refresh tokens with reuse detection, and Argon2 password hashing following OWASP practices.",
        },
        {
          title: "API",
          text: "The MVP's core API for specialist profiles, syndicates, credential review and role-based access, with one error shape and an OpenAPI spec the frontend builds against.",
        },
        {
          title: "Data and infrastructure",
          text: "Flyway-versioned PostgreSQL schema, a Docker Compose environment, unit tests, and an S3 media pipeline that validates uploads and converts them to WebP.",
        },
      ],
      details: [],
      tech: ["Java 25", "Spring Boot", "PostgreSQL", "Docker"],
      links: [{ label: "Read the case study", href: "/projects/nemouw" }],
    },
    {
      id: "linfolio-backend-engineer",
      organization: "Codendot",
      role: "Backend Engineer",
      company: "Linfolio (by Codendot)",
      location: "Tripoli, Lebanon",
      period: "Aug 2025 - Sep 2026",
      employmentType: "Full-time",
      workMode: "On-site",
      context: "Linfolio",
      summary:
        "Profile and mini-website builder serving nearly 500 customers. I was one of two backend engineers in a team of five.",
      highlights: [
        "Owned authentication with a provider-agnostic design. Google and Apple sign-in sit behind a Firebase layer, and adding Apple took barely half an hour.",
        "Owned the production data migration: 34 tables, 47 foreign keys and about 80,000 rows, with no discrepancy in the profiles I checked by hand.",
        "Validated login, signup, guest-to-user migration and payments on the server, following OWASP principles.",
      ],
      areas: [],
      details: [
        "Built REST APIs for the multi-tenant platform, including some onboarding APIs, with RBAC, JWT sessions, email verification and rate limiting.",
        "Enforced subscription tier features at the API level, so plan rules cannot be bypassed.",
        "Added queue-based email processing and server-side media uploads with image optimization and per-tier storage controls.",
        "Built custom domain linking, backend-driven SEO and an admin API with filtering, pagination, CRUD and alerting.",
      ],
      tech: ["PHP", "Yii2", "Vue 3", "MySQL", "Firebase"],
      links: [
        { label: "Read the case study", href: "/projects/linfolio" },
        { label: "linfolio.com", href: "https://linfolio.com" },
      ],
    },
    {
      id: "codendot-full-stack-engineer",
      organization: "Codendot",
      role: "Full-Stack Developer",
      company: "Codendot",
      location: "Tripoli, Lebanon",
      period: "Dec 2024 - Sep 2026",
      employmentType: "Full-time",
      workMode: "On-site",
      highlights: [],
      areas: [],
      details: [
        "Built and maintained features across a PHP/Yii2 and Vue 3 multi-tenant SaaS platform with admin, reseller, and customer user types.",
        "Optimized MySQL schemas through indexing, normalization, and PHP Yii2 migrations, and reduced N+1 queries using eager loading to improve dashboard and report performance.",
        "Integrated and extended the MMEPay platform around external payment APIs, implementing backend features, configuration, database schema changes, permissions, agent management, and transaction reporting.",
        "Built database-driven multilingual support for TreeTreat, enabling new language launches through database migrations without application-code changes.",
        "Implemented server-side filtering, pagination, validation, and input handling to reject invalid data prior to persistence.",
      ],
      tech: ["PHP", "Yii2", "Vue 3", "MySQL"],
    },
  ],
};
