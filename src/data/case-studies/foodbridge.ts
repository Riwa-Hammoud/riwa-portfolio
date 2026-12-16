import type { CaseStudy } from "@/types";

export const FOODBRIDGE_REPO_URL = "https://github.com/Riwa-Hammoud/FoodBridge";

export const foodBridgeStudy: CaseStudy = {
  summary:
    "An AI-powered platform that connects restaurants with surplus food to the NGOs and charities best suited to receive it. It was my first real project, built with a teammate in three weeks.",
  role: "Full stack developer (backend focused)",
  period: "May 2023 - Jul 2023",
  status: "Presented to a jury, being refactored",
  links: [{ label: "View on GitHub", href: FOODBRIDGE_REPO_URL }],
  sections: [
    {
      id: "overview",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "FoodBridge addresses food waste by connecting restaurants with NGOs and charities that support people in need. Restaurants donate surplus food, and NGOs discover, request and receive donations. The result is less waste and more access to food for people who need it.",
        },
        {
          type: "paragraph",
          text: "I built it in the Tashgheel 2 program with the Lebanese Association for Scientific Research (LASeR) and presented it to a jury. It was my very first real project, which is why I am so proud of it.",
        },
      ],
    },
    {
      id: "role",
      title: "My role and the team",
      blocks: [
        {
          type: "list",
          items: [
            "A team of two: a friend and me. We were both full stack and worked in an agile way, with prioritized tasks in ClickUp and daily and weekly meetings.",
            "Most of the work was backend, because the frontend relied on a template and ready-made components.",
            "Built the backend APIs in Django and designed the donor and recipient data model.",
            "Trained and improved the AI model that finds the best charity for each donation, so food is not wasted on excess or spoiled.",
          ],
        },
      ],
    },
    {
      id: "matching",
      title: "How the matching works",
      blocks: [
        {
          type: "paragraph",
          text: "The system recommends the most suitable charity for a donation, and the restaurant decides whether to deliver the food to it. It matches on the criteria that decide whether a donation works: location, quantity (so a small charity is not given too much food), freshness and how long the food will last.",
        },
        {
          type: "paragraph",
          text: "The model is a feedforward neural network built with Keras. It takes nine input features and predicts a binary outcome: whether a restaurant and an NGO are a suitable match.",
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
              title: "AI instead of manual matching",
              text: "I chose a neural network to match restaurants and NGOs and rejected relying on manual matching. The goal was to raise matching accuracy from 30% to 88%.",
            },
            {
              title: "Improve the model iteratively",
              text: "The first model was not good enough. I cleaned the data, retrained and fine-tuned it through experiments instead of accepting the first result.",
            },
            {
              title: "Core problem over extra features",
              text: "We focused on connecting restaurants with NGOs and left out features unrelated to that purpose. We prioritized functionality over design, while keeping the interface appealing.",
            },
          ],
        },
      ],
    },
    {
      id: "challenges",
      title: "Challenges",
      blocks: [
        {
          type: "paragraph",
          text: "The hardest parts were the tight three-week deadline and building an AI matching model for the first time. This was before the AI hype, so we did it on our own. Improving the model and its data to raise accuracy took the most effort.",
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
            "It was my first time working on the backend of a platform. I learned backend and database concepts, and built the result without AI.",
            "How to work with a teammate in an agile way.",
            "How to build and improve an AI model, and to use AI where it pays off instead of randomly.",
            "To pay attention to the smallest details, from the poster and presentation to the demo, and to communicate the business value instead of the technical details.",
            "The value of working on a project that solves a real business problem.",
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Outcome",
      blocks: [
        {
          type: "paragraph",
          text: "The jury was impressed by what two beginners achieved in just three weeks. One of the jury members, who was also the COO of a company, contacted me again about a year and a half later, after I graduated. I joined that company, Codendot, as my first full-time job, and this project is what led to it.",
        },
      ],
    },
    {
      id: "different",
      title: "What is different from my work now",
      blocks: [
        {
          type: "paragraph",
          text: "The code is honestly spaghetti, and I know it. Today I would pay the most attention to secret management and keep the code clean, with a real structure like the one I use on Nemouw. That is why I forked the project: I am planning to refactor it fully and deploy it.",
        },
      ],
    },
  ],
};
