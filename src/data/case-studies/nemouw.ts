import type { CaseStudy } from "@/types";

export const NEMOUW_REPO_URL = "https://github.com/nemouw-platform/nemouw";

export const nemouwStudy: CaseStudy = {
  summary:
    "A trusted discovery platform where patients find verified speech, occupational and psychomotor therapists, special educators and other allied health specialists, and specialists showcase their qualifications. I co-founded it and own the backend, database and DevOps.",
  role: "Co-founder, backend and DevOps",
  period: "Sep 2026 - Present",
  status: "Pre-launch MVP, launching by the end of January 2027",
  facts: [{ label: "Team", value: "Two co-founders: backend and frontend" }],
  highlights: [
    "A modular Spring Boot monolith on Java 25, split into four modules whose boundaries are enforced by tests.",
    "Cookie-based authentication with rotating single-use refresh tokens, reuse detection and a database check of the session on every request.",
    "Four container images built by CI and a production Compose stack behind Cloudflare, with database migrations as a one-shot step.",
  ],
  links: [{ label: "View on GitHub", href: NEMOUW_REPO_URL }],
  sections: [
    {
      id: "overview",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "Patients struggle to find the right speech, occupational and psychomotor therapists, special educators and other allied health specialists. Nemouw lets them discover suitable care based on their needs, location and expertise.",
        },
        {
          type: "paragraph",
          text: "For specialists, it is a place to improve their visibility, present their qualifications and be discovered by other professionals, so they can collaborate and refer patients to the right colleague.",
        },
        {
          type: "paragraph",
          text: "Trust is the core of the product. A specialist only appears in discovery after their syndicate or an admin has verified them.",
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
            "I own the backend, the database and DevOps. My co-founder owns the frontend. I handle deployment, and we take its decisions together.",
            "Design and build the API: specialist profiles, syndicates, credential review and role-based access.",
            "Set up authentication, the PostgreSQL schema with Flyway migrations, the media pipeline and the Docker Compose environment.",
            "Document the API with OpenAPI so the frontend can be built in parallel.",
            "Build the CI that publishes the container images and the production Compose setup.",
          ],
        },
      ],
    },
    {
      id: "product",
      title: "The product",
      blocks: [
        {
          type: "figure",
          src: "/images/projects/nemouw/search.webp",
          alt: "The Nemouw search page with a search bar, filter chips for condition, specialty, availability, age, price, language, gender and experience, and one specialist card in the results.",
          caption: "Discovery: search by condition, name or place, then filter and sort. Only verified specialists appear.",
          width: 1917,
          height: 907,
        },
        {
          type: "figure",
          src: "/images/projects/nemouw/profile.webp",
          alt: "A Nemouw specialist profile with a verified badge, WhatsApp and call buttons, and cards for years of experience, ages treated and languages.",
          caption: "A specialist profile, shown here with test data.",
          width: 1917,
          height: 903,
        },
        {
          type: "figure",
          src: "/images/projects/nemouw/signup.webp",
          alt: "The first step of the Nemouw specialist sign-up: first name, last name and email, with a Send my code button.",
          caption: "Step 1 of the sign-up. A 6-digit code is emailed to confirm the address.",
          width: 1917,
          height: 903,
        },
      ],
    },
    {
      id: "design",
      title: "System design",
      blocks: [
        {
          type: "paragraph",
          text: "The backend is one Spring Boot application, a modular monolith. The code is split by feature into four modules, and each module may only use the public API of the ones it depends on. A test fails the build if a module reaches into another.",
        },
        {
          type: "table",
          caption: "The four modules and what each may use.",
          columns: ["Module", "Owns", "May use"],
          rows: [
            ["user", "Sign-up, sessions, passwords, tokens, roles", "Nothing"],
            ["media", "Image resizing to WebP, PDF validation, S3 storage, cleanup jobs", "Nothing"],
            ["syndicate", "Syndicates, their staff and access rules", "user"],
            ["specialist", "Profiles, credentials, locations, availability and discovery", "user, media, syndicate"],
          ],
        },
        {
          type: "flow",
          label: "Production setup",
          caption: "The two Next.js apps and the API sit behind one nginx, which sits behind Cloudflare.",
          stages: [
            [{ label: "Web and admin", detail: "Next.js" }],
            [{ label: "nginx", detail: "behind Cloudflare" }],
            [{ label: "Spring Boot backend", detail: "Java 25", highlight: true }],
            [
              { label: "PostgreSQL" },
              { label: "S3", detail: "media" },
              { label: "Resend", detail: "email" },
            ],
          ],
        },
      ],
    },
    {
      id: "auth",
      title: "Authentication and sessions",
      blocks: [
        {
          type: "paragraph",
          text: "Sign-up has three steps, so an account only exists once its owner has proved the email address and chosen a password.",
        },
        {
          type: "flow",
          label: "Specialist sign-up",
          caption: "The setup token works on exactly one endpoint, so it can never become a session.",
          stages: [
            [{ label: "Name and email" }],
            [{ label: "6-digit code", detail: "valid for 10 minutes" }],
            [{ label: "Setup token", detail: "15 minutes, one purpose", highlight: true }],
            [{ label: "Password set", detail: "account is active" }],
          ],
        },
        {
          type: "table",
          caption: "The two tokens, both kept only in HttpOnly cookies.",
          columns: ["Token", "Lives for", "How it is protected"],
          rows: [
            ["Access token", "15 minutes", "A JWT, and the session is also checked in the database on every request"],
            ["Refresh token", "90 days", "Random, single-use, stored only as a SHA-256 hash, scoped to the auth path"],
          ],
        },
      ],
    },
    {
      id: "data-model",
      title: "Data model",
      collapsed: true,
      blocks: [
        {
          type: "paragraph",
          text: "The MVP schema in PostgreSQL, as drawn by DBeaver. Identity and sessions sit on one side, and the specialist profile, credentials, locations and availability on the other. Specialist profiles are stored per language (English, Arabic and French), and media files point to S3 keys.",
        },
        {
          type: "figure",
          src: "/images/projects/nemouw/schema.webp",
          alt: "A DBeaver entity relationship diagram of the Nemouw database, with tables for users, sessions, verification tokens, syndicates, specialists, credentials, locations, availabilities, conditions and media.",
          caption: "The database schema of the MVP. Account deletion is not implemented yet.",
          width: 1429,
          height: 3156,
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
              title: "Spark Java to Spring Boot",
              decision: "Move the backend from Spark Java to Spring Boot as the requirements grew.",
              why: "Spring Boot gives a structured ecosystem and built-in support for authentication, validation and testing. Spark means a lot of hand wiring and less ecosystem support, so it suits small apps and microservices better than a SaaS I plan to scale. It was a good way to learn what happens behind the scenes, and the migration later made the work faster.",
              considered: "Staying on Spark Java.",
            },
            {
              title: "Package by feature",
              decision: "Organize the code around business features instead of technical layers.",
              why: "Spring Modulith tests fail the build when one module reaches into another. This keeps the codebase modular and easier to split later if the product needs it.",
            },
            {
              title: "Passwords are never normalized before hashing",
              decision: "Hash passwords with Argon2id exactly as the user typed them, while search input gets Unicode normalization.",
              why: "I keep NFC only when checking a new password against the banned-password list, so a weak password cannot slip past by using another form of the same character.",
            },
            {
              title: "An explicit API contract",
              decision: "Design the API before writing code, with one error shape and an OpenAPI specification for the whole API.",
              why: "The frontend builds against the contract while the backend is still being written.",
            },
            {
              title: "Paginated search without N+1 queries",
              decision: "Discovery returns one page at a time, with a page size capped at 50. The conditions and locations of the whole page are loaded in two batched queries, not one query per specialist.",
              why: "Search stays fast and gives quick responses even when the number of specialists grows. Results are ordered with a tie-break on the id, so a specialist never repeats or goes missing between pages.",
            },
            {
              title: "Versioned database, reproducible setup",
              decision: "A Flyway-versioned PostgreSQL schema and a Docker Compose environment.",
              why: "Any machine can run the same system.",
            },
            {
              title: "A smaller MVP on purpose",
              decision: "No patient login and no patient data in the MVP.",
              why: "Handling that data comes with policies I want to research properly after launch.",
              tradeoff: "Patients cannot have accounts yet, so features such as booking wait.",
            },
          ],
        },
      ],
    },
    {
      id: "password-lesson",
      title: "A bug I found by auditing my own auth",
      blocks: [
        {
          type: "paragraph",
          text: "While auditing the authentication logic, I found a hidden risk. I was applying strict Unicode normalization (NFKC) before hashing, and NFKC treats visual look-alikes as identical, for example a wide letter and a standard one. Two different passwords could collapse into the same hash, which quietly reduces entropy.",
        },
        {
          type: "paragraph",
          text: "NIST suggests the gentler NFC form, but the deeper I dug the clearer it became that the right answer was to stop normalizing passwords before hashing at all. OWASP says to validate a password exactly as the user typed it. Nemouw's users are in Lebanon, where English is the main language for credentials, so the risk from over-normalizing is higher than the risk from skipping it.",
        },
      ],
    },
    {
      id: "business-logic",
      title: "Business logic: verification and account status",
      blocks: [
        {
          type: "paragraph",
          text: "A syndicate or admin first approves a specialist using their syndicate code number, and then every credential they add is reviewed. Two independent statuses describe a specialist: verification status (pending, active or rejected) answers whether the specialist is approved, and user status (active or suspended) answers whether the account can currently use the platform.",
        },
        {
          type: "list",
          items: [
            "Login requires an active user status.",
            "Discovery requires an active user status and an active verification status.",
            "Pending and rejected specialists can still log in, but are not discoverable.",
            "Suspending an account never overwrites the verification status, so an approved specialist becomes discoverable again as soon as they are unsuspended.",
          ],
        },
      ],
    },
    {
      id: "security",
      title: "Access control",
      blocks: [
        {
          type: "paragraph",
          text: "There are four roles: admin, syndicate staff, specialist and patient. Only specialists can register themselves.",
        },
        {
          type: "list",
          items: [
            "Path-level rules live in the security configuration, so every new endpoint needs its own rule. Specialist routes are specialist-only, admin routes are admin-only, and syndicate and credential routes are for admins or staff.",
            "Rules that depend on data, such as staff of this syndicate or reviewer of this credential, are custom annotations built on method-level security.",
            "Public routes read no token at all, so a stale cookie can never block them.",
            "Every request is checked against the active session, which is how a suspension takes effect immediately.",
            "Reusing a refresh token after a short grace window revokes the whole session.",
          ],
        },
      ],
    },
    {
      id: "deployment",
      title: "Deployment and operations",
      blocks: [
        {
          type: "paragraph",
          text: "A GitHub Actions workflow builds four container images, backend, database migration, web and admin, and publishes them to the GitHub container registry. The production Compose stack runs them behind nginx and Cloudflare, with secrets passed as Docker secrets and not as environment variables.",
        },
        {
          type: "list",
          items: [
            "Database migrations run in a one-shot container, and the backend only starts after it finishes.",
            "The backend runs as a non-root user in a layered image, with memory limits and JVM flags tuned to a small server.",
            "Requests are rate limited per route, with stricter budgets for login, code verification and code sending.",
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
            "Scoping an MVP is hard when you have a long list of features you want. I had to fight my perfectionism and think through every possibility before making business decisions like leaving out patient accounts.",
            "Review what I know instead of relying on it. I check current guidance (OWASP, NIST) before taking a security decision.",
            "Use AI effectively, not blindly.",
            "Rebase and merge properly, to work well with others on GitHub and keep the history clean.",
            "Design the API before writing any code.",
          ],
        },
      ],
    },
    {
      id: "different",
      title: "What was different from my older projects",
      collapsed: true,
      blocks: [
        {
          type: "paragraph",
          text: "Linfolio was a large SaaS built with a package-by-layer structure. On Nemouw I made the decisions from a backend engineering perspective: module boundaries enforced by tests, every route denied unless a rule allows it, and sessions checked in the database on each request.",
        },
        {
          type: "paragraph",
          text: "I am also planning deployment and observability, and I learned about design systems. I will apply the design system once Nemouw is in production and starts getting its first clients.",
        },
      ],
    },
    {
      id: "next",
      title: "What is next",
      blocks: [
        {
          type: "list",
          items: [
            "Launch before the end of January 2027. The first users who helped validate the idea will try it and review it.",
            "Show it to syndicates and onboard them, so future users arrive through the syndicates that talk about us.",
            "After launch, first confirm that syndicates have everything they need to verify specialists, because that is the core of the platform.",
            "Booking.",
            "Letting specialists translate their profile into several languages.",
            "Plans and payments. The plans are already defined as business logic but their features are not built yet. Everything in the MVP stays free.",
          ],
        },
      ],
    },
  ],
};
