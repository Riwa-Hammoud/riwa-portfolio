import type { CareerContent } from "@/types";

export const careerContent: CareerContent = {
  title: "Experience",
  subtitle: "Where code met real users",
  organizations: {
    Nemouw: { period: "Sep 2026 - Present", location: "Lebanon" },
    Codendot: { period: "Dec 2024 - Sep 2026", location: "Tripoli, Lebanon" },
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
        "Nemouw helps patients find verified speech, occupational and psychomotor therapists, special educators and other allied health specialists.",
      highlights: [
        { label: "Architecture", text: "Migrated the backend from Spark Java to Spring Boot and organized it by feature." },
        { label: "Security", text: "Built OTP signup, single-use rotating refresh tokens and Argon2id password hashing." },
        { label: "API", text: "Built the core MVP endpoints and documented them with OpenAPI." },
        { label: "Infrastructure", text: "Set up PostgreSQL with Flyway migrations, Docker Compose, an S3 media pipeline and CI that builds the container images." },
      ],
      tech: ["Java 25", "Spring Boot", "PostgreSQL", "Docker"],
      link: { label: "Read the case study", href: "/projects/nemouw" },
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
      summary: "Profile and mini-website builder with nearly 500 customers.",
      highlights: [
        { text: "Owned authentication, including Google and Apple sign-in." },
        { text: "Migrated about 80,000 rows across 34 tables to a new schema." },
        { text: "Built custom domains, per-profile SEO and the admin API." },
      ],
      tech: ["PHP", "Yii2", "Vue 3", "MySQL"],
      link: { label: "Read the case study", href: "/projects/linfolio" },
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
      summary: "Built full websites for clients and added features to large existing systems.",
      highlights: [
        {
          label: "Client websites",
          text: "Built from A to Z for clients in Lebanon and Saudi Arabia, from a professional order to a food products company, and fixed many others.",
        },
        {
          label: "MME",
          text: "Added services such as Securite Expat and MMEPAY Local Transactions, with API data, invoices, reports and permission migrations.",
        },
        {
          label: "TreeTreat",
          text: "Built multilingual support across the database, Yii2 back office and Framework7 app, ready for new languages.",
        },
        {
          label: "Dentify",
          text: "As a junior, quickly traced and fixed a bug in one of the company's most complex codebases.",
        },
      ],
      tech: ["PHP", "Yii2", "Vue 3", "Framework7", "MySQL"],
    },
  ],
};
