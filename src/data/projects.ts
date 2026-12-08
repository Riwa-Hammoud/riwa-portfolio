import { foodBridgeStudy } from "@/data/case-studies/foodbridge";
import { linfolioStudy } from "@/data/case-studies/linfolio";
import { wajbatiStudy } from "@/data/case-studies/wajbati";
import { wastaStudy } from "@/data/case-studies/wasta";
import { nemouwStudy } from "@/data/case-studies/nemouw";
import type { ProjectsContent } from "@/types";

/** The first card leads the grid. Cards without a `study` stay summaries. */
export const projectsContent: ProjectsContent = {
  title: "My Projects",
  subtitle: "Selected work and things I have built",
  actionLabel: "View case study",
  items: [
    {
      id: "nemouw",
      title: "Nemouw",
      description:
        "Specialist-discovery platform I am co-founding. I build its Spring Boot backend, while my co-founder owns the frontend.",
      image: {
        src: "/images/projects/nemouw.svg",
        alt: "Nemouw project cover with a network of connected nodes",
      },
      tech: ["java", "spring", "postgresql", "docker"],
      study: nemouwStudy,
    },
    {
      id: "linfolio",
      title: "Linfolio",
      description:
        "SaaS platform that turns user profiles into business-ready landing pages. I built and maintained its backend APIs at Codendot, serving nearly 500 customers.",
      image: {
        src: "/images/projects/linfolio.svg",
        alt: "Linfolio project cover with profile page blocks",
      },
      tech: [],
      study: linfolioStudy,
    },
    {
      id: "foodbridge",
      title: "FoodBridge",
      description:
        "AI platform that matches surplus restaurant food with charities to cut food waste. I built the donor and recipient data model and the matching logic in Django, lifting model accuracy from 30% to 88%.",
      image: {
        src: "/images/projects/foodbridge.svg",
        alt: "FoodBridge project cover with a bridge over a river",
      },
      tech: ["django", "python"],
      study: foodBridgeStudy,
    },
    {
      id: "wasta",
      title: "Wasta",
      description:
        "Networking app that connects job seekers with employers. As backend team lead I designed the API schema, built the REST endpoints and implemented authentication end to end on Node.js and MongoDB.",
      image: {
        src: "/images/projects/wasta.svg",
        alt: "Wasta project cover with connected profile cards",
      },
      tech: ["nodejs", "mongodb"],
      study: wastaStudy,
    },
    {
      id: "wajbati",
      title: "Wajbati",
      description:
        "RAG dietary chatbot with personalized recommendations, built as the final project of the Zaka AI training. I prepared 100K+ recipe records and fine-tuned the models under GPU limits.",
      image: {
        src: "/images/projects/wajbati.svg",
        alt: "Wajbati project cover with chat bubbles",
      },
      tech: ["python", "huggingFace"],
      study: wajbatiStudy,
    },
  ],
};
