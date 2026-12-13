import type { AboutContent, StatsContent } from "@/types";

export const statsContent: StatsContent = {
  label: "At a glance",
  items: [
    {
      value: "3+ years",
      label: "building software",
      track: [
        { name: "2023", note: "FoodBridge" },
        { name: "2024" },
        { name: "2025" },
        { name: "2026", note: "Today" },
      ],
    },
    {
      value: "SaaS",
      label: "backends, end to end",
      track: [{ name: "Data" }, { name: "Auth" }, { name: "APIs" }, { name: "Deploy" }],
    },
    {
      value: "B2B & HealthTech",
      label: "products I've worked on",
      track: [
        { name: "Linfolio", note: "B2B" },
        { name: "Nemouw", note: "HealthTech" },
      ],
    },
  ],
};

export const aboutContent: AboutContent = {
  title: "About",
  lead: "I think my favorite part of software is figuring out what should exist in the first place.",
  story: [
    "I was passionate about the “informatique” class everyone hated in school. We learned some simple Python and binary, and I even did some AI research. That's when I was sure I wanted to learn software. I started with a course, then my university degree, where I discovered my love for the business side too and dreamt of bringing my own projects to life.",
    "Since day one, what I've enjoyed most about building is more than writing code, it's all the thinking behind building software. So every project I've built ever since had its idea come from a real problem I wanted to solve, from planning till delivering. My bottleneck was deploying, so I started diving into it, learned it, and now I'm planning and building my own SaaS, launching soon.",
    "In a few years, I dream of becoming a team lead and improving my SaaS further. I want to have impact instead of keeping my ideas and projects on my laptop. Some problems can't be solved on the ground, but software solutions can help solve the problem, or part of it, digitally.",
  ],
  contactLabel: "Say Hello",
};
