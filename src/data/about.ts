import type { AboutContent, StatsContent } from "@/types";

export const statsContent: StatsContent = {
  label: "At a glance",
  items: [
    {
      path: "~/since-2023",
      value: "3+ years",
      label: "building software",
      detail: "Starting with FoodBridge",
    },
    {
      path: "~/what-i-build",
      value: "SaaS",
      label: "backends, end to end",
      detail: "Data models, auth, APIs, deployment",
    },
    {
      path: "~/where",
      value: "B2B & HealthTech",
      label: "products I've worked on",
      detail: "Linfolio and Nemouw",
    },
  ],
};

export const aboutContent: AboutContent = {
  title: "About",
  lead: "The part of building I enjoy most is all the thinking behind the software, even more than the code.",
  story: [
    "I loved the “informatique” class that everyone else at school hated. We learned some simple Python, binary and AI research there, and that's when I knew I wanted to code. I took a course, then went to university, where I found out I love the business side too and started dreaming about bringing my own projects to life.",
    "Since then, every project I've built has started with a real problem I wanted to solve, and I've taken it from planning to delivery. Deploying was where I got stuck, so I dived in and learned it. Now I'm planning and building my own SaaS, Nemouw, launching soon.",
    "In a few years I dream of being a team lead and making Nemouw much better. I want to have an impact, and ideas that stay on my laptop don't have one. Software can't fix everything on the ground, but it can solve some problems, or part of them, digitally.",
  ],
  contactLabel: "Say Hello",
};
