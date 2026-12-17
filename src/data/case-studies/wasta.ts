import type { CaseStudy } from "@/types";

/** Written from the author's LinkedIn project entry, the senior project report, the product backlog, the feasibility study and the pitch slides. */
export const wastaStudy: CaseStudy = {
  summary:
    "A mobile app that matches students with the right internships and helps companies find the right candidates. It was my senior project at university, and I led its backend. We pitched it to our professors and at the Injaz competition, and won second place.",
  role: "Backend team lead",
  period: "Sep 2023 - May 2024",
  status: "University senior project, won 2nd place at the Injaz competition",
  facts: [{ label: "Team", value: "Three students" }],
  highlights: [
    "Led the backend of a three-person team: API schema, REST endpoints, authentication and the database.",
    "Backed the idea with a 152-response survey, a feasibility study and a five-year break-even analysis.",
    "Pitched it to our professors and at the Injaz competition, and won second place.",
  ],
  links: [],
  sections: [
    {
      id: "overview",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "The gap between university and work hurts both sides of the internship process. Students have little guidance in finding internships, get mismatched opportunities, hear nothing back after applying, and lack professional connections. Companies struggle to find the right talent, waste time training students who are not a fit, and receive too many applications.",
        },
        {
          type: "paragraph",
          text: "Wasta is the Arabic word for the connections that open doors. The idea was to give every student that connection: one app that matches the best students with the right internship at the right company.",
        },
        {
          type: "stats",
          items: [
            { value: "152", label: "Survey responses" },
            { value: "103", label: "Were looking for an internship" },
            { value: "8.06", label: "Average rating, out of 10, for recommending the service" },
          ],
        },
        {
          type: "figure",
          src: "/images/projects/wasta/survey-looking.webp",
          alt: "Survey results for the question: are you currently looking for an internship. 103 answered yes, 26 no, and 23 are currently working or already have an internship.",
          caption: "Before building anything, we surveyed students. 103 of 152 were looking for an internship.",
          width: 1370,
          height: 530,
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
            "Designed and built the database.",
            "Designed the mobile app's UI and UX in Figma. The Flutter frontend was built by my two teammates.",
            "Wrote the functional requirements, the level 0 and level 1 data flow diagrams, the feasibility study, the SDLC model and the ethical guidelines.",
            "Coordinated task distribution across a team of three and resolved scope and priority conflicts to keep the project on track for the graduation deadline.",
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
              "Sign up, log in and recover a password, with onboarding. Browse and filter internships and apply. Message companies, and use CV, cover letter and interview support services.",
            ],
            [
              "Companies",
              "Sign up and onboard. Post and manage internships, review applications and schedule interviews. Message students and see an analytics dashboard.",
            ],
            [
              "Freelance trainers",
              "Planned: students who use the service could become freelance trainers, which keeps the platform sustainable and gives them experience and income.",
            ],
          ],
        },
        {
          type: "figure",
          src: "/images/projects/wasta/app-screens.webp",
          alt: "Four Wasta app screens: the student home screen with recommended internships, an internship description, the services and pricing screen, and the company dashboard with internship statistics.",
          caption: "The UI I designed in Figma: student home, internship details, services and the company dashboard.",
          width: 1800,
          height: 936,
        },
      ],
    },
    {
      id: "design",
      title: "System design",
      blocks: [
        {
          type: "paragraph",
          text: "Before writing code we modelled the system. The level 0 diagram shows the three actors and what flows between them and the app. The level 1 diagram breaks that down into the actual processes and data stores.",
        },
        {
          type: "figure",
          src: "/images/projects/wasta/dfd-0.webp",
          alt: "Level 0 data flow diagram. Recruiters send internships to manage and receive top-tier students, internship seekers apply and receive internship details, and managers handle app management and activity, all through the Wasta app.",
          caption: "Level 0 data flow: the recruiter, the internship seeker and the manager around the Wasta app.",
          width: 1600,
          height: 745,
        },
        {
          type: "figure",
          src: "/images/projects/wasta/dfd-1.webp",
          alt: "Level 1 data flow diagram showing profile creation, internship posting, applications, chat, subscriptions and payments, interview scheduling and the calendar, with their data stores.",
          caption:
            "Level 1 data flow: profiles, internship posts, applications, chat, premium subscriptions, interview scheduling and notifications.",
          width: 996,
          height: 1125,
        },
        {
          type: "paragraph",
          text: "Premium students unlock the matching feature. They submit their skills and preferences, the app finds the best matching internships, and they apply with their CV. The recruiter reviews the application, and the student gets a notification and an email with the result.",
        },
      ],
    },
    {
      id: "data",
      title: "Data model and application flow",
      collapsed: true,
      blocks: [
        {
          type: "figure",
          src: "/images/projects/wasta/er.webp",
          alt: "Entity relationship diagram with users, internship seekers, freelance trainers, internships, companies, applications, interviews, quizzes, skills and the CV, cover letter and interview services.",
          caption: "ER diagram: users, companies, internships, applications, interviews, quizzes and the paid services.",
          width: 1600,
          height: 789,
        },
        {
          type: "figure",
          src: "/images/projects/wasta/sequence.webp",
          alt: "Sequence diagram of an application: the seeker creates and sends an application, the recruiter reviews it, then accepted interns are notified and an interview is scheduled, and rejected interns are notified.",
          caption: "An application from start to finish: apply, review, then accept and schedule an interview, or reject.",
          width: 1200,
          height: 1125,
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
              title: "Agile Scrum",
              decision:
                "Build in short sprints and keep a prioritized product backlog instead of planning everything up front.",
              why: "We had three stakeholders (students, companies, trainers) and expected feedback to change the product. Short cycles let us show progress and adjust.",
              tradeoff:
                "The backlog held 38 user stories across 13 sprints, so we had to rank them: 21 high, 9 medium and 8 low priority.",
            },
            {
              title: "MongoDB instead of Firebase",
              decision: "Store the data in MongoDB.",
              why: "It is open source, handles high traffic well and gave us more freedom and lower costs than Firebase.",
              considered: "Firebase",
              tradeoff: "Firebase ships real-time sync and many other services out of the box, which we would have had to build ourselves.",
            },
            {
              title: "Flutter for one mobile codebase",
              decision: "Build the app in Flutter so one codebase covers both iOS and Android.",
              why: "It is open source, which fit our requirement to use free tools, and it is cross-platform without a loss in quality.",
            },
          ],
        },
      ],
    },
    {
      id: "business",
      title: "The business side",
      blocks: [
        {
          type: "paragraph",
          text: "A senior project does not need a business model, but a pitch does. We priced each service, built a feasibility study with risks and costs, and projected revenue over five years.",
        },
        {
          type: "figure",
          src: "/images/projects/wasta/revenue.webp",
          alt: "Revenue streams: CV writing for 5 dollars, cover letter writing for 7 dollars, interview preparation for 11 dollars, internship guiding for 22 dollars, and a full package for 29 dollars after a 35 percent discount.",
          caption: "Revenue streams: four services, plus a full package at a 35% discount.",
          width: 1360,
          height: 800,
          bare: false,
        },
        {
          type: "figure",
          src: "/images/projects/wasta/break-even.webp",
          alt: "Line chart of revenue and total costs over five years. Revenue crosses costs in the second year and keeps growing. Cumulative cash flow turns positive in the second half of year three.",
          caption:
            "Break-even analysis over five years. Revenue passes costs in year two, and the cumulative cash flow turns positive in the second half of year three.",
          width: 1600,
          height: 640,
        },
        {
          type: "paragraph",
          text: "The feasibility study also listed the main risks and how to reduce them: technical risks such as scalability and integration, resource risks inside a small team, security and data privacy, and low user adoption. For adoption, the answer was to survey users, test with a beta version and adjust.",
        },
      ],
    },
    {
      id: "pitch",
      title: "The pitch",
      blocks: [
        {
          type: "paragraph",
          text: "We pitched Wasta twice: to our professors for the senior project, and at the Injaz competition, where the prize was funding and access to their network. Injaz ran a training before the pitch, which taught us the business side: who pays, how much, and when the idea earns its money back.",
        },
        {
          type: "paragraph",
          text: "A pitch needs a hook to keep people listening. This is the slide we used to hook the audience, in front of our professors and at Injaz.",
        },
        {
          type: "figure",
          src: "/images/projects/wasta/hook.webp",
          alt: "Opening slide of the pitch: Can Wasta get you an internship?",
          caption: "The hook we used to grab the audience.",
          width: 1600,
          height: 900,
        },
        {
          type: "paragraph",
          text: "We won second place. We chose not to continue with the idea: the competition was very strong, and as fresh graduates and new developers we were afraid of failing.",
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
            "How to pitch, and how to add a hook that keeps people listening.",
            "The business side of a product: pricing, costs, break-even and risks, learned through the Injaz training.",
            "How to lead a backend and balance the priorities of a small team under a deadline.",
          ],
        },
      ],
    },
  ],
};
