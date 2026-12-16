import type { CaseStudy } from "@/types";

/** Written from the author's LinkedIn project entry and the project's presentation deck. */
export const wastaStudy: CaseStudy = {
  summary:
    "A mobile app that matches students with the right internships and helps companies find the right candidates. It was my senior project at university, and I led its backend.",
  role: "Backend team lead",
  period: "Sep 2023 - May 2024",
  status: "University senior project, pitched at a startup competition",
  facts: [{ label: "Team", value: "Three students" }],
  highlights: [
    "Led the backend of a three-person team: API schema, REST endpoints and authentication.",
    "Defined the API first, so the Flutter frontend could be built in parallel.",
    "Pitched it at the GIL competition by Injaz, with a feasibility study and a break-even analysis.",
  ],
  links: [],
  sections: [
    {
      id: "overview",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "We ran a survey and found problems on both sides. Students have little guidance in finding internships, get mismatched opportunities, hear nothing back after applying, and lack professional connections. Companies struggle to find the right talent, waste time training students who are not a fit, and receive too many applications.",
        },
        {
          type: "paragraph",
          text: "Wasta matches the best students with the right internship at the right company through one app.",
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
            "Led backend development: designed the API schema, built the REST endpoints and implemented authentication end to end.",
            "Coordinated task distribution across a team of three and resolved scope and priority conflicts to keep the project on track for the graduation deadline.",
            "Designed the mobile app's UI in Figma.",
            "Pitched the idea at the GIL competition by Injaz, with a feasibility study.",
          ],
        },
      ],
    },
    {
      id: "build",
      title: "How we built it",
      blocks: [
        {
          type: "flow",
          label: "Wasta API-first workflow",
          caption:
            "The API was defined before the frontend needed it, so the backend and the mobile app moved in parallel.",
          stages: [
            [{ label: "API schema", detail: "designed first", highlight: true }],
            [
              { label: "Backend (me)", detail: "Node.js and MongoDB" },
              { label: "Mobile app", detail: "Flutter, two teammates" },
            ],
            [{ label: "Wasta app", detail: "students and companies" }],
          ],
        },
      ],
    },
    {
      id: "product",
      title: "What the app does",
      blocks: [
        {
          type: "table",
          columns: ["Who", "What they can do"],
          rows: [
            [
              "Students",
              "Sign up, log in and recover a password, with onboarding. Browse and filter internships and apply. Message companies, and use CV and interview support services.",
            ],
            [
              "Companies",
              "Sign up and onboard. Post and manage internships. Message students.",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "We also planned freelance trainer opportunities, analytics for companies and a monetization model built on service fees and ads, and we studied the break-even point as part of the pitch.",
        },
      ],
    },
    {
      id: "learned",
      title: "What I learned",
      blocks: [
        {
          type: "callout",
          label: "Define the API first",
          text: "It lets a team work in parallel. This was also my first time leading a backend and balancing the priorities of a small team, and I carried that into later projects.",
        },
      ],
    },
  ],
};
