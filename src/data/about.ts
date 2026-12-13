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
  lead: "It starts with a problem...",
  story: [
    "I was passionate about the \"informatique\" class everyone hated in school. We learned some basic Python and binary. That's when I knew I wanted to pursue software. I studied Computer Science at university, where I also discovered my interest in the business side.",
    "What I've enjoyed most since day one is the thinking behind building software, not just writing code. Every project I've built started with a real problem I wanted to solve. When deployment became my bottleneck, I decided to learn that too. Now, I'm building my own SaaS, Nemouw, which is getting ready to launch.",
    "In a few years, I hope to become a team lead and keep growing Nemouw. I want to see my ideas and projects make an impact beyond my laptop. Some problems are difficult to solve on the ground, but software can help tackle them, or at least part of them, digitally.",
  ],
  contactLabel: "Say Hello",
};
