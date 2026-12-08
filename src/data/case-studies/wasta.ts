import type { CaseStudy } from "@/types";

/** Written from the author's LinkedIn project entry and the project's presentation deck. */
export const wastaStudy: CaseStudy = {
  summary:
    "A mobile app that matches students with the right internships and helps companies find the right candidates. It was my university graduation project, and I led its backend.",
  role: "Backend team lead",
  period: "Sep 2023 - May 2024",
  status: "University graduation project, pitched at a startup competition",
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
            "Led backend development: designed the API schema, built the REST endpoints and implemented authentication end to end, so the mobile frontend could move in parallel without waiting on the backend.",
            "Coordinated task distribution across a team of three and resolved scope and priority conflicts to keep the project on track for the graduation deadline.",
            "Designed the mobile app's UI in Figma.",
            "Pitched the idea at the GIL competition by Injaz, with a feasibility study.",
          ],
        },
        {
          type: "paragraph",
          text: "The backend was built with Node.js and MongoDB, and the frontend with Flutter, written by the two other team members.",
        },
      ],
    },
    {
      id: "product",
      title: "What the app does",
      blocks: [
        {
          type: "list",
          items: [
            "Sign up, login and password recovery, with onboarding for students and companies.",
            "Internship listings with filters, descriptions and applications.",
            "Companies post and manage internships.",
            "Messaging between students and companies, plus CV and interview support services.",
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
          type: "paragraph",
          text: "Defining the API before the frontend needed it was the biggest lesson, because it lets a team work in parallel. This was also my first time leading a backend and balancing the priorities of a small team, and I carried that into later projects.",
        },
      ],
    },
  ],
};
