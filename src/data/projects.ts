import { foodBridgeStudy } from "@/data/case-studies/foodbridge";
import { linfolioStudy } from "@/data/case-studies/linfolio";
import { wajbatiStudy } from "@/data/case-studies/wajbati";
import { wastaStudy } from "@/data/case-studies/wasta";
import { nemouwStudy } from "@/data/case-studies/nemouw";
import type { ProjectsContent } from "@/types";

/** The first card leads the grid. Cards without a `study` stay summaries. */
export const projectsContent: ProjectsContent = {
  title: "Projects",
  subtitle: "Started with a problem, ended up with a product",
  actionLabel: "View case study",
  items: [
    {
      id: "nemouw",
      title: "Nemouw",
      eyebrow: "Co-founder, pre-launch",
      description:
        "Specialist-discovery platform I am co-founding. I build its Spring Boot backend, while my co-founder owns the frontend.",
      highlights: [
        "Single-use refresh tokens: a reused token revokes the session, and suspensions apply on the next request.",
        "Spring Modulith tests fail the build when a module reaches into another, keeping the code ready to split.",
        "Caught a password normalization flaw in my own auth audit, so different passwords never collapse into one hash.",
      ],
      image: {
        src: "/images/projects/nemouw.png",
        alt: "Nemouw project cover",
      },
      tech: ["java", "spring", "postgresql", "docker"],
      study: nemouwStudy,
    },
    {
      id: "linfolio",
      title: "Linfolio",
      eyebrow: "Backend engineer at Codendot",
      description:
        "SaaS platform that turns user profiles into business-ready landing pages. I built and maintained its backend APIs at Codendot, serving nearly 500 customers.",
      image: {
        src: "/images/projects/linfolio.png",
        alt: "Linfolio project cover",
      },
      tech: ["yii", "mysql", "vue", "typescript", "tailwind"],
      study: linfolioStudy,
    },
    {
      id: "foodbridge",
      title: "FoodBridge",
      eyebrow: "Backend and data model",
      description:
        "AI platform that matches surplus restaurant food with charities to cut food waste. I built the donor and recipient data model and the matching logic in Django, lifting model accuracy from 30% to 88%.",
      image: {
        src: "/images/projects/foodbridge.png",
        alt: "FoodBridge project cover with a bridge over a river",
      },
      tech: ["django", "python", "sqlite"],
      study: foodBridgeStudy,
    },
    {
      id: "wasta",
      title: "Wasta",
      eyebrow: "Backend team lead",
      description:
        "Networking app that connects job seekers with employers. As backend team lead, I designed the API schema, built the REST endpoints and implemented authentication end to end on Node.js and MongoDB.",
      image: {
        src: "/images/projects/wasta.jpeg",
        alt: "Wasta project cover with connected profile cards",
      },
      tech: ["nodejs", "mongodb"],
      study: wastaStudy,
    },
    {
      id: "wajbati",
      title: "Wajbati",
      eyebrow: "Final project, Zaka AI training",
      description:
        "RAG dietary chatbot with personalized recommendations, built as the final project of the Zaka AI training. I prepared 100K+ recipe records and fine-tuned the models under GPU limits.",
      image: {
        src: "/images/projects/wajbati.jpg",
        alt: "Wajbati project cover with chat bubbles",
      },
      tech: ["python", "rag", "mistral"],
      study: wajbatiStudy,
    },
  ],
};
