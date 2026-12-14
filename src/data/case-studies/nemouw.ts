import type { CaseStudy } from "@/types";

export const NEMOUW_REPO_URL = "https://github.com/nemouw-platform/nemouw";

export const nemouwStudy: CaseStudy = {
  summary:
    "A trusted discovery platform where patients find verified speech, occupational and psychomotor therapists, special educators and other allied health specialists, and specialists showcase their qualifications. I co-founded it and own the backend, database and DevOps.",
  role: "Co-founder, backend and DevOps",
  period: "Sep 2026 - Present",
  status: "Pre-launch MVP, launching by the end of January 2027",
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
            "I own the backend, the database and DevOps. My co-founder owns the frontend, and we handle deployment together.",
            "Design and build the API: specialist profiles, syndicates, credential review and role-based access.",
            "Set up authentication, the PostgreSQL schema with Flyway migrations, the media pipeline and the Docker Compose environment.",
            "Document the API with OpenAPI so the frontend can be built in parallel.",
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
              title: "Spark Java to Spring Boot",
              text: "The backend started on Spark Java. As requirements grew I chose Spring Boot for its structured ecosystem, maintainability, and built-in support for authentication, validation and testing. Spark is not a bad framework, but it means a lot of hand wiring and has less ecosystem support. It suits small apps and microservices better than a SaaS I plan to scale. It was a good way to learn what happens behind the scenes, and later the migration also made the work faster.",
            },
            {
              title: "Package by feature",
              text: "The code is organized around business features instead of technical layers, and Spring Modulith tests fail the build when one module reaches into another. This keeps the codebase modular and easier to split later if the product needs it.",
            },
            {
              title: "Passwords are never normalized before hashing",
              text: "Passwords are hashed with Argon2 exactly as the user typed them, while search input gets Unicode normalization. I keep NFC only when checking a new password against the banned-password list, so a weak password cannot slip past by using another form of the same character.",
            },
            {
              title: "An explicit API contract",
              text: "I design the API before writing code. Every error has the same shape and an OpenAPI specification describes the whole API, so the frontend builds against the contract.",
            },
            {
              title: "Versioned database, reproducible setup",
              text: "A Flyway-versioned PostgreSQL schema and a Docker Compose environment mean any machine can run the same system.",
            },
            {
              title: "A smaller MVP on purpose",
              text: "I decided there is no patient login or patient data in the MVP. Handling that data comes with policies I want to research properly after launch.",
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
            "Deleted accounts are purged after 30 days, along with everything related to them.",
          ],
        },
      ],
    },
    {
      id: "security",
      title: "Access control and sessions",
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
            "The access token is a short-lived JWT (15 minutes) in an HttpOnly cookie. The refresh token lasts 90 days, sits in a Strict cookie scoped to the auth path, and is single-use. Reusing one after a short grace window revokes the session.",
            "Public routes read no token at all, so a stale cookie can never block them.",
            "Password setup during signup uses a short-lived token with its own scope and no refresh token, so it can never become a session.",
            "Every request is checked against the active session, which is how suspension and account deletion take effect immediately.",
          ],
        },
      ],
    },
    {
      id: "learned",
      title: "What I learned",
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
      blocks: [
        {
          type: "paragraph",
          text: "Linfolio was a large SaaS built with a package-by-layer structure. On Nemouw I made the decisions from a backend engineering perspective: software engineering principles, clean code and separation of concerns, with security and reliability first.",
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
