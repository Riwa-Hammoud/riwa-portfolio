import type { AboutContent, StatsContent } from "@/types";

export const statsContent: StatsContent = {
  label: "At a glance",
  items: [
    { value: "3+ years", label: "Experience", icon: "briefcase" },
    { value: "SaaS", label: "Core Focus", icon: "layers" },
    { value: "B2B & HealthTech", label: "Industries Served", icon: "building" },
  ],
};

export const aboutContent: AboutContent = {
  title: "About",
  lead: "What I enjoy most is the thinking behind software.",
  story: [
    "It started with an “informatique” class at school, with a bit of Python, binary and AI research. A course came next, then a university degree, where I also grew to love the business side.",
    "Every project I've built started with a real problem, and I see it through from planning to delivery.",
    "Deployment was my bottleneck, so I learned it. Now I'm building my own SaaS, launching soon.",
    "In a few years, I want to lead a team and grow that SaaS, so my ideas make an impact instead of staying on my laptop.",
  ],
  contactLabel: "Say Hello",
};
