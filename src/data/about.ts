import type { AboutContent, StatsContent } from "@/types";

export const statsContent: StatsContent = {
  label: "At a glance",
  items: [
    { value: "3+ years", label: "building software", detail: "Since FoodBridge, in 2023" },
    { value: "SaaS", label: "backends, end to end", detail: "Data models, auth, APIs, deployment" },
    { value: "B2B & HealthTech", label: "products I've worked on", detail: "Linfolio and Nemouw" },
  ],
};

export const aboutContent: AboutContent = {
  title: "About",
  lead: "More than writing code, I enjoy all the thinking behind building software.",
  story: [
    "I was passionate about the “informatique” class everyone hated in school. We learned some simple Python and binary, and I even did some AI research. That's when I was sure I wanted to learn software. I started with a course, then my university degree, where I discovered my love for the business side too and dreamt of bringing my own projects to life.",
    "Since day one, what I've enjoyed most about building is more than writing code, it's all the thinking behind building software. So every project I've built ever since had its idea come from a real problem I wanted to solve, from planning till delivering. My bottleneck was deploying, so I started diving into it, learned it, and now I'm planning and building my own SaaS, Nemouw, launching soon.",
    "In a few years, I dream of becoming a team lead and improving my SaaS further. I want to have impact instead of keeping my ideas and projects on my laptop. Some problems can't be solved on the ground, but software solutions can help solve the problem, or part of it, digitally.",
  ],
  contactLabel: "Say Hello",
};
