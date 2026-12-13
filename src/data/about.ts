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
  statement: [
    { text: "I build the backend of " },
    { text: "multi-tenant SaaS", highlight: true },
    {
      text: " products: data models, APIs, authentication, and the infrastructure that gets them to production.",
    },
  ],
  story: [
    "I was passionate about my “informatique” class at school, where we learned some Python, binary and AI research. That's when I knew I wanted to learn to code. I started with a course, then went on to a university degree, where I also discovered a love for the business side and dreamt of bringing my own projects to life.",
    "Since day one, what I've enjoyed most is more than writing code: it's all the thinking behind building software. Every project I've built since started from a real problem I wanted to solve, from planning to delivery. Deployment was my bottleneck, so I dived in and learned it, and now I'm planning and building my own SaaS, launching soon.",
    "In a few years, I dream of becoming a team lead and taking my SaaS further. I want to have an impact instead of keeping my ideas and projects on my laptop. Not every problem can be solved on the ground, but software can help solve it, or part of it, digitally.",
  ],
  contactLabel: "Say Hello",
};
