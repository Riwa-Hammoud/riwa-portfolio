import type { AboutContent, StatsContent } from "@/types";

export const statsContent: StatsContent = {
  label: "At a glance",
  items: [
    { value: "3+ years", label: "Experience" },
    { value: "SaaS", label: "Core Focus" },
    { value: "B2B & HealthTech", label: "Industries Served" },
  ],
};

export const aboutContent: AboutContent = {
  title: "About",
  lead: "What I enjoy most about building is more than writing code: it's all the thinking behind the software.",
  story: [
    "I've been passionate about “informatique” class since school. We learned some simple Python, binary and AI research there, and that's when I was sure I wanted to learn coding. I started with a course, then my university degree, where I discovered my love for the business side too and dreamt of bringing my own projects to life.",
    "That's why every project I've built since day one started with a real problem I wanted to solve, from planning till delivering. My bottleneck was deploying, so I started diving into it, learned it, and now I'm planning and building my own SaaS, launching soon.",
    "In a few years, I dream of becoming a team lead and improving my SaaS further. I want to have an impact instead of keeping my ideas and projects on my laptop. Some problems can't be solved on the ground, but software solutions can help solve the problem, or part of it, digitally.",
  ],
  contactLabel: "Say Hello",
};
