import type { CaseStudy } from "@/types";

export const FOODBRIDGE_REPO_URL = "https://github.com/Riwa-Hammoud/FoodBridge";

export const foodBridgeStudy: CaseStudy = {
  summary:
    "An AI-powered platform that connects restaurants with surplus food to the NGOs and charities best suited to receive it. It was my first real project, built with a teammate in three weeks.",
  role: "Full stack developer (backend focused)",
  period: "May 2023 - Jul 2023",
  status: "Presented to a jury, being refactored",
  facts: [
    { label: "Team", value: "Two developers" },
    { label: "Built in", value: "Three weeks" },
  ],
  highlights: [
    "Built the Django backend APIs and the donor and recipient data model.",
    "Trained a neural network that recommends the best charity for each donation, lifting accuracy from 30% to 88%.",
    "Presented it to a jury. The COO on the jury later hired me at Codendot, my first full-time job.",
  ],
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
          type: "figure",
          src: "/images/projects/foodbridge/pie-chart.webp",
          alt: "Pie chart slide asking who is wasting the most food, with residential, restaurants, grocery stores, institutional and industrial shares, and a 20% reduction marked on the restaurants slice",
          caption: "A slide from the jury presentation: where food waste comes from, and the 20% reduction we targeted among restaurants.",
          width: 800,
          height: 450,
        },
        {
          type: "paragraph",
          text: "I built it in the Tashgheel 2 program with the Lebanese Association for Scientific Research (LASeR) and presented it to a jury. It was my very first real project, which is why I am so proud of it.",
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
            "A team of two: a friend and me. We were both full stack and worked in an agile way, with prioritized tasks in ClickUp and daily and weekly meetings.",
            "Most of the work was backend, because the frontend relied on a template and ready-made components.",
            "Built the backend APIs in Django and designed the donor and recipient data model.",
            "Trained and improved the AI model that finds the best charity for each donation, so food is not wasted on excess or spoiled.",
          ],
        },
      ],
    },
    {
      id: "features",
      title: "What it does",
      blocks: [
        {
          type: "paragraph",
          text: "Restaurants set up a profile and add their surplus donations. The matching model suggests the right charity, and the restaurant sends, undoes or confirms the request. The charity then receives the delivery details by SMS or email.",
        },
        {
          type: "figure",
          src: "/images/projects/foodbridge/features.webp",
          alt: "Road-map slide with six numbered features: set up a profile, add restaurant donations, matching with a charity using machine learning, send, undo and confirm requests, send SMS or email on the delivery details, and save Tripoli",
          caption: "The core features, from the jury presentation.",
          width: 800,
          height: 450,
        },
      ],
    },
    {
      id: "matching",
      title: "How matching works",
      blocks: [
        {
          type: "stats",
          items: [
            { value: "88%", label: "Model accuracy, up from 30%" },
            { value: "9", label: "Input features" },
            { value: "2", label: "Developers" },
            { value: "3 weeks", label: "To build it" },
          ],
        },
        {
          type: "flow",
          label: "FoodBridge matching flow",
          caption:
            "The model predicts whether a restaurant and an NGO are a suitable match. The restaurant makes the final call.",
          stages: [
            [
              { label: "Restaurant donation", detail: "quantity, freshness, shelf life" },
              { label: "NGOs and charities", detail: "candidate recipients" },
            ],
            [{ label: "Django API", detail: "backend APIs and data model" }],
            [{ label: "Matching model", detail: "Keras neural network", highlight: true }],
            [{ label: "Best-suited charity", detail: "recommended" }],
            [{ label: "Restaurant decides", detail: "delivers or not" }],
          ],
        },
        {
          type: "paragraph",
          text: "The system matches on the criteria that decide whether a donation works: location, quantity (so a small charity is not given too much food), freshness and how long the food will last.",
        },
        {
          type: "paragraph",
          text: "The model is a feedforward neural network built with Keras and trained separately in Python, then exported as an .h5 file. It takes nine input features and predicts a binary outcome: whether a restaurant and an NGO are a suitable match.",
        },
        {
          type: "figure",
          src: "/images/projects/foodbridge/accuracy.webp",
          alt: "Notebook output showing a test loss of 0.867 and a test accuracy of 0.8837",
          caption: "The trained model's test accuracy: 0.88 on held-out data.",
          width: 747,
          height: 121,
        },
        {
          type: "figure",
          src: "/images/projects/foodbridge/prediction.webp",
          alt: "Notebook code showing the Good Match and Not Matching labels and the charity locations encoded as numbers",
          caption: "Categorical columns are encoded as numbers before training, including the match label and the charity locations.",
          width: 747,
          height: 284,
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
              title: "AI instead of manual matching",
              decision: "Use a neural network to match restaurants and NGOs, and do not rely on manual matching.",
              why: "The goal was to raise matching accuracy from 30% to 88%.",
            },
            {
              title: "Improve the model step by step",
              decision: "Clean the data, retrain and fine-tune through experiments instead of accepting the first result.",
              why: "The first model started at 30% accuracy, and improving the model and its data took the most effort.",
            },
            {
              title: "Core problem over extra features",
              decision: "Focus on connecting restaurants with NGOs and leave out features unrelated to that purpose.",
              why: "The deadline was three weeks.",
              tradeoff: "Functionality came before design, while keeping the interface appealing.",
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
          type: "paragraph",
          text: "The jury was impressed by what two beginners achieved in just three weeks. One of the jury members, who was also the COO of a company, contacted me again about a year and a half later, after I graduated. I joined that company, Codendot, as my first full-time job, and this project is what led to it.",
        },
        {
          type: "callout",
          label: "The hardest part",
          text: "The tight three-week deadline and building an AI matching model for the first time. This was before the AI hype, so we did it on our own.",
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
      id: "today",
      title: "Looking back",
      blocks: [
        {
          type: "paragraph",
          text: "The code is honestly spaghetti, and I know it. Today I would pay the most attention to secret management and keep the code clean, with a real structure like the one I use on Nemouw. That is why I forked the project: I am planning to refactor it fully and deploy it.",
        },
      ],
    },
  ],
};
