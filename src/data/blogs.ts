import type { BlogsContent } from "@/types";

const POSTS_BASE = "https://www.linkedin.com/posts/riwa-hammoud_";

/** Stories published on the site, newest first. Everything else lives on LinkedIn. */
export const blogsContent: BlogsContent = {
  title: "Field Notes",
  subtitle: "Experiments, lessons, and stories from building software.",
  actionLabel: "Read post",
  items: [
    {
      id: "hazel-coffee-deployment",
      title: "AI can give you the commands. You still need to understand the flow",
      description:
        "I took university students from a laptop to Docker, a server, a domain and HTTPS, one stage at a time.",
      image: {
        src: "/images/blog/hazel-coffee.jpeg",
        alt: "Cover illustration with steps climbing from a laptop to a secured server",
      },
      publishedAt: "2026-12-02",
      tags: ["Deployment", "Docker", "Teaching"],
      body: [
        { type: "paragraph", text: "AI can give you the commands. You still need to understand the flow." },
        {
          type: "paragraph",
          text: "The students I taught had been trying to deploy with AI, without understanding how the pieces fit together. So I started with one question: who can access this app right now? Only me, on my laptop.",
        },
        {
          type: "paragraph",
          text: "The demo was Hazel Coffee, a small coffee shop website built with Node.js and Express, with a contact form that sends email through Resend. We took it to production one stage at a time, and each stage fixed a problem the previous one left open:",
        },
        {
          type: "list",
          items: [
            "Localhost: run it on a laptop",
            "Docker: package it, so it runs the same everywhere",
            "Server: host it on a machine with a public IP",
            "Domain: give the IP a name with a DNS record",
            "Nginx: one public entry point in front of the app",
            "HTTPS: encrypt traffic with Let's Encrypt, renewed automatically",
          ],
        },
        {
          type: "paragraph",
          text: "Every code change is saved as a Git tag, so anyone can jump to a known state and compare what changed. Moving to the server and adding DNS needed no code change at all.",
        },
        {
          type: "paragraph",
          text: "I closed with CI/CD, as an idea only. Doing every step by hand each time the code changes is repetitive and error-prone, which is what a pipeline automates.",
        },
        {
          type: "paragraph",
          text: "By the end, the students understood the concepts. With the flow in your head, AI answers a precise question instead of guessing for you.",
        },
        {
          type: "paragraph",
          text: "A demo is not production. Monitoring, backups, secrets management and automated tests come next. The code and step by step guide are on GitHub: github.com/Riwa-Hammoud/hazel-coffee",
        },
      ],
    },
    {
      id: "docker-build-droplet",
      title: "A tutorial won't prepare you for a live server dying",
      description:
        "Debugging a Docker build that overloaded a droplet, then moving the build to GitHub Actions and GHCR.",
      image: {
        src: "/images/blog/deployment.png",
        alt: "Cover illustration with stacked container boxes",
      },
      publishedAt: "2026-05-13",
      tags: ["Docker", "DevOps", "Debugging"],
      sourceUrl: `${POSTS_BASE}backenddevelopment-devops-docker-activity-7460256593226395648-NbRK`,
      body: [
        { type: "paragraph", text: "A tutorial won't prepare you for a live server dying." },
        {
          type: "paragraph",
          text: "A friend asked me to help deploy his brother's website. I applied everything I'd learned. But when Docker tried to build the image directly on the server, bun build consumed so much RAM it overloaded the droplet. The site went down.",
        },
        { type: "paragraph", text: "Here's how I debugged it:" },
        {
          type: "list",
          items: [
            "SSH'd into the server",
            "Opened htop and watched RAM spike to 100%",
            "Identified bun build as the culprit",
            "Tried memory swap, it helped, but was not enough",
            "Final fix: moved the Docker build to GitHub Actions, pushed the image to GHCR, pulled the ready-made image on the server",
          ],
        },
        { type: "paragraph", text: "No heavy build on the server. Downtime cut to a minimum." },
        { type: "paragraph", text: "Real debugging is calm, methodical, and tool-driven. Not guesswork." },
      ],
    },
  ],
};
